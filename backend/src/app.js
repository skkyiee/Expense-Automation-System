const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');


const expensesRoute = require('./routes/expenses');
const authRoute = require('./routes/auth');


const app = express();
app.use(cors());
app.use(bodyParser.json());


app.get('/', (req, res) => res.json({ ok: true, message: 'Expense Tracker API' }));
app.use('/auth', authRoute);
app.use('/api/expenses', expensesRoute);


module.exports = app;