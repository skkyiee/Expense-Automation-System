const axios = require('axios');


async function notifyExpense(slackWebhookUrl, expense) {
if (!slackWebhookUrl) return;
const payload = {
text: `New expense detected: *${expense.vendor || 'Unknown'}* — ${expense.amount || 'N/A'} ${expense.currency || ''} on ${expense.date ? new Date(expense.date).toISOString().slice(0,10) : 'unknown'}`
};
try {
await axios.post(slackWebhookUrl, payload);
} catch (err) {
console.warn('Slack notify failed', err.message);
}
}


module.exports = { notifyExpense };