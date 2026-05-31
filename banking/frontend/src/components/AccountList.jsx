import React from "react";

function AccountList() {
  const accounts = [
    {
      id: 1,
      accountNumber: "1001",
      accountHolder: "Nandini",
      accountType: "Savings",
      balance: 25000,
    },
    {
      id: 2,
      accountNumber: "1002",
      accountHolder: "Rahul",
      accountType: "Current",
      balance: 50000,
    },
    {
      id: 3,
      accountNumber: "1003",
      accountHolder: "Priya",
      accountType: "Savings",
      balance: 15000,
    },
  ];

  return (
    <div>
      <h2>Account List</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Account Number</th>
            <th>Account Holder</th>
            <th>Account Type</th>
            <th>Balance</th>
          </tr>
        </thead>

        <tbody>
          {accounts.map((account) => (
            <tr key={account.id}>
              <td>{account.accountNumber}</td>
              <td>{account.accountHolder}</td>
              <td>{account.accountType}</td>
              <td>₹{account.balance}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AccountList;