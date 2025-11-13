import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';


export default function ExpenseChart({ expenses }) {
const data = expenses.map(e => ({
date: new Date(e.date).toLocaleDateString(),
amount: e.amount || 0
})).reverse();


return (
<div className="my-6">
<h3 className="text-lg font-semibold mb-2">Spending Over Time</h3>
<ResponsiveContainer width="100%" height={300}>
<LineChart data={data}>
<CartesianGrid strokeDasharray="3 3" />
<XAxis dataKey="date" />
<YAxis />
<Tooltip />
<Line type="monotone" dataKey="amount" stroke="#2563eb" strokeWidth={2} />
</LineChart>
</ResponsiveContainer>
</div>
);
}