const mongoose = require('mongoose');


const UserSchema = new mongoose.Schema({
email: { type: String, required: true, unique: true },
google: {
accessToken: String,
refreshToken: String,
tokenExpiry: Date
},
netsuite: {
accessToken: String,
refreshToken: String,
tokenExpiry: Date
},
slack: {
webhookUrl: String
},
createdAt: { type: Date, default: Date.now }
});


module.exports = mongoose.model('User', UserSchema);