import React from 'react';


export default function ExpenseTable({ expenses }) {
return (
<div className="overflow-x-auto">
<table className="min-w-full border border-gray-200 mt-4">
<thead>
<tr className="bg-gray-100">
<th className="border p-2">Vendor</th>
<th className="border p-2">Amount</th>
<th className="border p-2">Date</th>
<th className="border p-2">Category</th>
</tr>
</thead>
<tbody>
{expenses.map((e) => (
<tr key={e._id} className="text-center">
<td className="border p-2">{e.vendor}</td>
<td className="border p-2">${e.amount?.toFixed(2)}</td>
<td className="border p-2">{new Date(e.date).toLocaleDateString()}</td>
<td className="border p-2">{e.category || '-'}</td>
</tr>
))}
</tbody>
</table>
</div>
);
}