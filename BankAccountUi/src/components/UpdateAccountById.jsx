import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { updateAccountById, viewAccountById } from "../api";

const UpdateAccountById = () => {
  const [account, setAccount] = useState([])
  const navigate = useNavigate()

  const { id } = useParams();
  useEffect(() => {
    const fetchData = async () => {
      const re = await viewAccountById(id)
      setAccount(re.data)
    }
    fetchData()
  }, [])

  const updateData = async () => {
    await updateAccountById(id, account)
    
  }

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Page Title */}
      <h1 className="text-2xl font-semibold text-gray-800 mb-6">
        Update Account
      </h1>



      {/* Update Form */}
      <div className="max-w-xl bg-white p-6 rounded-lg shadow">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Account Details
        </h2>

        <form className="space-y-4">
          {/* Account Holder Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Account Holder Name
            </label>
            <input
              type="text"
              value={account.bandHolderName}
              onChange={(e) => setAccount({ ...account, bandHolderName: e.target.value })}
              placeholder="Enter account holder name"
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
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
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400">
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
              type="number"
              value={account.balance}
              onChange={(e) => setAccount({ ...account, balance: e.target.value })}
              placeholder="Enter balance"
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Open Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Open Date
            </label>
            <input
              type="date"
              value={account.openDate}
              onChange={(e) => setAccount({ ...account, openDate: e.target.value })}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              onClick={() => {
                updateData()
                alert("successfully updated")
                navigate('/viewaccount')
              }}
              className="px-6 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
            >
              Update
            </button>
            <button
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

export default UpdateAccountById;
