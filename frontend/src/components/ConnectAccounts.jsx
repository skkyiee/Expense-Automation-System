import React from 'react';


export default function ConnectAccounts() {
const connectGoogle = () => {
window.location.href = '/auth/google';
};


return (
<div className="flex justify-center mb-6">
<button onClick={connectGoogle} className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700">
Connect Gmail Account
</button>
</div>
);
}