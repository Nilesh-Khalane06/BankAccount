import React, { useEffect, useState } from "react";
import { createAccount } from "../api";

const AddAccount = () => {
  const [account, setAccount] = useState({
    bandHolderName: "",
    accountType: "",
    balance: 0.0,
    openDate: ""
  })
  console.log(account)
  const formhandling = async (e) => {

    e.preventDefault();

    await createAccount(account);

    setAccount({
      bandHolderName: "",
      accountType: "",
      balance: 0.0,
      openDate: ""
    })
  }
  
  const resetbtn=()=>{
     setAccount({
      bandHolderName: "",
      accountType: "",
      balance: 0.0,
      openDate: ""
    })
  }

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Page Title */}
      <h1 className="text-2xl font-semibold text-gray-800 mb-6">
        Add New Account
      </h1>

      {/* Form Card */}
      <div className="max-w-xl bg-white p-6 rounded-lg shadow">
        <form
          onSubmit={formhandling}
          className="space-y-4">
          {/* Account Holder Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Account Holder Name
            </label>
            <input
              value={account.bandHolderName}
              onChange={(e) => setAccount({ ...account, bandHolderName: e.target.value })}
              type="text"
              placeholder="Enter account holder name"
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          {/* Account Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Account Type
            </label>
            <select
              value={account.accountType}
              onChange={(e) => setAccount({ ...account, accountType: e.target.value })}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option>Select account type</option>
              <option>Savings</option>
              <option>Current</option>
              <option>Fixed Deposit</option>
            </select>
          </div>

          {/* Balance */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Balance
            </label>
            <input
              value={account.balance}
              onChange={(e) => setAccount({ ...account, balance: e.target.value })}
              type="number"
              placeholder="Enter balance"
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              required

            />
          </div>

          {/* Open Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Open Date
            </label>
            <input
              value={account.openDate}
              onChange={(e) => setAccount({ ...account, openDate: e.target.value })}
              type="date"
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
            >
              Save
            </button>
            <button
            onClick={resetbtn}
              type="reset"
              className="px-6 py-2 bg-gray-400 text-white rounded-md hover:bg-gray-500"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddAccount;
