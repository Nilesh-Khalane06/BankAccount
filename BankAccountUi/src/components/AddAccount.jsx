import React, { useState } from "react";
import { createAccount } from "../api";

const AddAccount = () => {
  const [account, setAccount] = useState({
    bandHolderName: "",
    accountType: "",
    balance: 0.0,
    openDate: ""
  });

  const [newdata, setNewdata] = useState([]);

  const formhandling = async (e) => {
    e.preventDefault();
    const re = await createAccount(account);
    setNewdata(re.data);

    setAccount({
      bandHolderName: "",
      accountType: "",
      balance: 0.0,
      openDate: ""
    });
  };

  const resetbtn = () => {
    setAccount({
      bandHolderName: "",
      accountType: "",
      balance: 0.0,
      openDate: ""
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl">
        
        {/* Header */}
        <div className="bg-blue-600 text-white p-6 rounded-t-xl shadow">
          <h1 className="text-2xl font-bold">Add New Account</h1>
          <p className="text-sm text-blue-100">
            Fill in the details to create a new bank account
          </p>
        </div>

        {/* Form */}
        <div className="bg-white p-6 rounded-b-xl shadow-lg">
          <form onSubmit={formhandling} className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div>
              <label className="text-sm font-medium text-gray-700">
                Account Holder Name
              </label>
              <input
                value={account.bandHolderName}
                onChange={(e) =>
                  setAccount({ ...account, bandHolderName: e.target.value })
                }
                type="text"
                className="mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                placeholder="Enter name"
                required
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">
                Account Type
              </label>
              <select
                value={account.accountType}
                onChange={(e) =>
                  setAccount({ ...account, accountType: e.target.value })
                }
                className="mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
              >
                <option>Select account type</option>
                <option>Savings</option>
                <option>Current</option>
                <option>Fixed Deposit</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">
                Balance
              </label>
              <input
                value={account.balance}
                onChange={(e) =>
                  setAccount({ ...account, balance: e.target.value })
                }
                type="number"
                className="mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                placeholder="Enter balance"
                required
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">
                Open Date
              </label>
              <input
                value={account.openDate}
                onChange={(e) =>
                  setAccount({ ...account, openDate: e.target.value })
                }
                type="date"
                className="mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                required
              />
            </div>

            {/* Buttons */}
            <div className="col-span-1 md:col-span-2 flex justify-end gap-4 mt-4">
              <button
                type="reset"
                onClick={resetbtn}
                className="px-6 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Save Account
              </button>
            </div>
          </form>
        </div>

        {/* Result Card */}
        {newdata?.id && (
          <div className="mt-6 bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-lg font-semibold text-gray-800 mb-3">
              Account Created Successfully
            </h2>
            <div className="grid grid-cols-2 gap-2 text-sm text-gray-700">
              <p><b>ID:</b> {newdata.id}</p>
              <p><b>Name:</b> {newdata.bandHolderName}</p>
              <p><b>Type:</b> {newdata.accountType}</p>
              <p><b>Balance:</b> ₹{newdata.balance}</p>
              <p><b>Open Date:</b> {newdata.openDate}</p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default AddAccount;
