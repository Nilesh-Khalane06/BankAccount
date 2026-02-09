import React, { useEffect, useState } from "react";
import { viewAccountById } from "../api";

const ViewAccountById = () => {
  const [account, setAccount] = useState([])

  const [id, setId] = useState(0)

  const fetchdata = async (id) => {
    const re = await viewAccountById(id)
    setAccount(re.data)
    console.log(re.data)
  }

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Page Title */}
      <h1 className="text-2xl font-semibold text-gray-800 mb-6">
        View Account Details
      </h1>

      {/* Search Card */}
      <div className="max-w-xl bg-white p-6 rounded-lg shadow mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Enter Account ID
        </label>
        <div className="flex gap-3">
          <input
            value={id}
            onChange={(e) => setId(e.target.value)}
            type="number"
            placeholder="Account ID"
            className="flex-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={fetchdata}
            type="submit"
            className="px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
          >
            Search
          </button>
        </div>
      </div>

      {/* Account Details Card */}
      <div className="max-w-xl bg-white p-6 rounded-lg shadow">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Account Information
        </h2>

        <div className="space-y-3 text-sm text-gray-700 mb-6">
          <div className="flex justify-between">
            <span className="font-medium">Account Holder Name:</span>
            <span>Gopal More</span>
          </div>

          <div className="flex justify-between">
            <span className="font-medium">Account Type:</span>
            <span>Savings</span>
          </div>

          <div className="flex justify-between">
            <span className="font-medium">Balance:</span>
            <span>₹ 50,000</span>
          </div>

          <div className="flex justify-between">
            <span className="font-medium">Open Date:</span>
            <span>2024-05-10</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button
            type="button"
            className="px-6 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
          >
            Update
          </button>

          <button
            type="button"
            className="px-6 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewAccountById;
