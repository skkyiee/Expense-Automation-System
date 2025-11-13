const cron = require('node-cron');
const User = require('../models/User');
const Expense = require('../models/Expense');
const { createOAuthClient, listReceiptMessages, getMessage, getBodyFromMessage } = require('../services/gmailService');
const { extractAmount, extractDate, extractVendor } = require('../services/parserService');
const { notifyExpense } = require('../services/slackService');
const { pushExpenseToNetSuite } = require('../services/netsuiteService');


function startPolling() {
// run every 2 minutes
cron.schedule('*/2 * * * *', async () => {
console.log('[pollGmail] running poll job');
const users = await User.find({ 'google.refreshToken': { $exists: true } });
for (const user of users) {
try {
const oAuth2Client = createOAuthClient();
oAuth2Client.setCredentials({ refresh_token: user.google.refreshToken });
const messages = await listReceiptMessages(oAuth2Client);
for (const m of messages) {
const exists = await Expense.findOne({ rawEmailId: m.id });
if (exists) continue;
const msg = await getMessage(oAuth2Client, m.id);
const body = getBodyFromMessage(msg) || msg.snippet || '';
const subjectHeader = (msg.payload && msg.payload.headers || []).find(h=>h.name==='Subject');
const subject = subjectHeader ? subjectHeader.value : msg.snippet;
const vendor = extractVendor(subject, body);
const amount = extractAmount(body);
const date = extractDate(body) || new Date();
const expense = new Expense({ user: user._id, vendor, amount, date, description: msg.snippet, rawEmailId: m.id });
await expense.save();
await notifyExpense(user.slack?.webhookUrl || process.env.SLACK_WEBHOOK_URL, expense);
const res = await pushExpenseToNetSuite(expense, user);
if (res && res.success) {
expense.netsuiteSynced = true;
await expense.save();
}
}
} catch (err) {
console.error('[pollGmail] error for user', user.email, err.message);
}
}
});
}


module.exports = { startPolling };