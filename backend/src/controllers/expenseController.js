const Expense = require('../models/Expense');


async function list(req, res) {
// for simplicity we assume single user: query param userId or return all
try {
const userId = req.query.userId || null;
const q = userId ? { user: userId } : {};
const expenses = await Expense.find(q).sort({ date: -1 }).limit(1000);
res.json(expenses);
} catch (err) {
res.status(500).json({ error: err.message });
}
}


async function create(req, res) {
try {
// accept user in body for this starter project
const e = new Expense(req.body);
await e.save();
res.json(e);
} catch (err) {
res.status(400).json({ error: err.message });
}
}


module.exports = { list, create };