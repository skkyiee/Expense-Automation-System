const express = require('express');
const router = express.Router();
const { google } = require('googleapis');
const User = require('../models/User');


function createOAuthClient() {
return new google.auth.OAuth2(
process.env.GOOGLE_CLIENT_ID,
process.env.GOOGLE_CLIENT_SECRET,
process.env.GOOGLE_REDIRECT_URI
);
}


// Redirect to Google's consent screen
router.get('/google', (req, res) => {
const oAuth2Client = createOAuthClient();
const url = oAuth2Client.generateAuthUrl({
access_type: 'offline',
scope: ['https://www.googleapis.com/auth/gmail.readonly','profile','email']
});
res.redirect(url);
});


// Google OAuth callback
router.get('/google/callback', async (req, res) => {
const code = req.query.code;
if (!code) return res.status(400).send('Missing code');
const oAuth2Client = createOAuthClient();
try {
const { tokens } = await oAuth2Client.getToken(code);
oAuth2Client.setCredentials(tokens);
// get profile email
const oauth2 = google.oauth2({ auth: oAuth2Client, version: 'v2' });
const info = await oauth2.userinfo.get();
const email = info.data.email;
let user = await User.findOne({ email });
if (!user) user = new User({ email });
user.google = user.google || {};
if (tokens.refresh_token) user.google.refreshToken = tokens.refresh_token;
if (tokens.access_token) user.google.accessToken = tokens.access_token;
if (tokens.expiry_date) user.google.tokenExpiry = new Date(tokens.expiry_date);
await user.save();
// simple success page
res.send('<h2>Google account connected. You can close this tab.</h2>');
} catch (err) {
console.error('OAuth callback error', err.message);
res.status(500).send('Authentication error');
}
});


module.exports = router;