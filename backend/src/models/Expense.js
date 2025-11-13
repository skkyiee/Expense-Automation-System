const mongoose = require('mongoose');

const ExpenseSchema = new mongoose.Schema({
user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
source: { type: String, default: 'gmail' },
vendor: String,
amount: Number,
currency: { type: String, default: 'USD' },
date: Date,
category: String,
description: String,
rawEmailId: { type: String, index: true },
netsuiteSynced: { type: Boolean, default: false },
createdAt: { type: Date, default: Date.now }
});


module.exports = mongoose.model('Expense', ExpenseSchema);