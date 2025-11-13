import React, { useEffect, useState } from 'react';
import ExpenseTable from './ExpenseTable';
import ExpenseChart from './ExpenseChart';


export default function Dashboard() {
const [expenses, setExpenses] = useState([]);
const [loading, setLoading] = useState(true);


useEffect(() => {
fetch('/api/expenses')
.then(res => res.json())
.then(data => {
setExpenses(data);
setLoading(false);
})
.catch(err => {
console.error(err);
setLoading(false);
});
}, []);


const total = expenses.reduce((sum, e) => sum + (e.amount || 0), 0);


if (loading) return <div className="text-center">Loading expenses...</div>;


return (
<div className="max-w-4xl mx-auto bg-white shadow rounded p-4">
<h2 className="text-xl font-semibold mb-4">Dashboard</h2>
<p className="mb-4">Total Expenses: <strong>${total.toFixed(2)}</strong></p>
<ExpenseChart expenses={expenses} />
<ExpenseTable expenses={expenses} />
</div>
);
}