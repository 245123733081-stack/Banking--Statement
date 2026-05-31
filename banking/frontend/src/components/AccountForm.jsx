import { useState } from "react";

function AccountDetails() {
  const [account, setAccount] = useState({
    accountNumber: "",
    accountHolder: "",
    accountType: "",
    balance: "",
  });

  const handleChange = (e) => {
    setAccount({
      ...account,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(account);
    alert("Account Details Submitted");
  };

  return (
    <div>
      <h2>Account Details</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Account Number:</label>
          <input
            type="text"
            name="accountNumber"
            value={account.accountNumber}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Account Holder Name:</label>
          <input
            type="text"
            name="accountHolder"
            value={account.accountHolder}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Account Type:</label>
          <select
            name="accountType"
            value={account.accountType}
            onChange={handleChange}
            required
          >
            <option value="">Select Type</option>
            <option value="Savings">Savings</option>
            <option value="Current">Current</option>
          </select>
        </div>

        <div>
          <label>Balance:</label>
          <input
            type="number"
            name="balance"
            value={account.balance}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit">Save Account</button>
      </form>
    </div>
  );
}

export default AccountDetails;