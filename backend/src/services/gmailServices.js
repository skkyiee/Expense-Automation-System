const { google } = require('googleapis');
const Base64 = require('js-base64').Base64;


function createOAuthClient() {
return new google.auth.OAuth2(
process.env.GOOGLE_CLIENT_ID,
process.env.GOOGLE_CLIENT_SECRET,
process.env.GOOGLE_REDIRECT_URI
);
}


async function listReceiptMessages(oauth2Client, query = 'receipt OR invoice OR "payment confirmation"') {
const gmail = google.gmail({ version: 'v1', auth: oauth2Client });
const res = await gmail.users.messages.list({ userId: 'me', q: query, maxResults: 50 });
return res.data.messages || [];
}


async function getMessage(oauth2Client, messageId) {
const gmail = google.gmail({ version: 'v1', auth: oauth2Client });
const res = await gmail.users.messages.get({ userId: 'me', id: messageId, format: 'full' });
return res.data;
}


function getBodyFromMessage(msg) {
// try to find text/plain in parts
const parts = msg.payload.parts || [];
function findPlain(parts) {
for (const p of parts) {
if (p.mimeType === 'text/plain') return p.body && p.body.data;
if (p.parts) {
const found = findPlain(p.parts);
if (found) return found;
}
}
return null;
}
let data = findPlain(parts) || (msg.payload && msg.payload.body && msg.payload.body.data) || null;
if (!data) return null;
try {
const cleaned = data.replace(/-/g, '+').replace(/_/g, '/');
return Base64.decode(cleaned);
} catch (err) {
// fallback
return Buffer.from(data, 'base64').toString('utf8');
}
}


module.exports = { createOAuthClient, listReceiptMessages, getMessage, getBodyFromMessage };