import React from 'react';
import Dashboard from './components/Dashboard';
import ConnectAccounts from './components/ConnectAccounts';


export default function App() {
return (
<div className="min-h-screen bg-gray-50 p-6">
<h1 className="text-3xl font-bold mb-6 text-center">Smart Expense Tracker</h1>
<ConnectAccounts />
<Dashboard />
</div>
);
}