import React from "react";

const Home = () => {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Page Title */}
      <h1 className="text-2xl font-semibold text-gray-800 mb-6">
        Dashboard
      </h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-sm text-gray-500">Total Accounts</h2>
          <p className="text-3xl font-bold text-blue-600 mt-2">25</p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-sm text-gray-500">Active Accounts</h2>
          <p className="text-3xl font-bold text-green-600 mt-2">18</p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-sm text-gray-500">Inactive Accounts</h2>
          <p className="text-3xl font-bold text-red-600 mt-2">7</p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Recent Activity
        </h2>

        <ul className="space-y-3 text-sm text-gray-700">
          <li>✔ New account added</li>
          <li>✔ Account details updated</li>
          <li>✔ Balance credited</li>
          <li>✔ Account closed</li>
        </ul>
      </div>
    </div>
  );
};

export default Home;
