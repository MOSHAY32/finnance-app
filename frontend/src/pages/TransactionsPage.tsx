// src/pages/TransactionsPage.tsx
import React, { useState } from 'react';

interface Transaction {
  id: number;
  date: string;
  type: 'income' | 'expense';
  amount: number;
  description: string;
}

const dummyTransactions: Transaction[] = [
  { id: 1, date: '2026-02-26 14:30', type: 'income', amount: 200, description: 'Salary' },
  { id: 2, date: '2026-02-25 18:15', type: 'expense', amount: 50, description: 'Groceries' },
  { id: 3, date: '2026-02-25 09:00', type: 'income', amount: 100, description: 'Freelance' },
];

export const TransactionsPage: React.FC = () => {
  const [transactions] = useState<Transaction[]>(dummyTransactions);

  const totalAssets = transactions.reduce(
    (acc, tx) => (tx.type === 'income' ? acc + tx.amount : acc - tx.amount),
    0
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Transactions</h1>
        <div className="bg-white p-4 rounded-xl shadow-md text-right">
          <span className="text-gray-500 block text-sm">Total Assets</span>
          <span className="font-bold text-xl">${totalAssets}</span>
        </div>
      </div>

      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left p-4 text-gray-500">Date</th>
              <th className="text-left p-4 text-gray-500">Description</th>
              <th className="text-left p-4 text-gray-500">Type</th>
              <th className="text-right p-4 text-gray-500">Amount</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(tx => (
              <tr key={tx.id} className="border-b hover:bg-gray-50 transition">
                <td className="p-4 text-gray-700">{tx.date}</td>
                <td className="p-4 text-gray-700">{tx.description}</td>
                <td
                  className={`p-4 font-bold ${
                    tx.type === 'income' ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {tx.type === 'income' ? 'Income' : 'Expense'}
                </td>
                <td className={`p-4 text-right font-bold ${tx.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                  {tx.type === 'income' ? '+' : '-'}${tx.amount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default TransactionsPage