import React, { useEffect, useState } from "react";
import { viewAllAccounts } from "../api";

const ViewAllAccount = () => {

  const [accounts, setAccounts] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    fetchAccounts();
  }, [page]);

  const fetchAccounts = async () => {
    const response = await viewAllAccounts(page, 5);
    setAccounts(response.data.content);
    setTotalPages(response.data.totalPages);
  };

  return (
    <div className="p-6">

      {/* Heading */}
      <h2 className="text-2xl font-bold text-gray-700 mb-6">
        All Bank Accounts
      </h2>

      {/* Table Card */}
      <div className="bg-white shadow-md rounded-xl overflow-hidden">

        <table className="min-w-full text-sm text-left text-gray-600">
          <thead className="bg-blue-500 text-white uppercase text-xs">
            <tr>
              <th className="px-6 py-3">ID</th>
              <th className="px-6 py-3">Holder Name</th>
              <th className="px-6 py-3">Account Type</th>
              <th className="px-6 py-3">Balance</th>
              <th className="px-6 py-3">Open Date</th>
            </tr>
          </thead>

          <tbody>
            {accounts.map((acc, index) => (
              <tr
                key={acc.id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4">{acc.id}</td>
                <td className="px-6 py-4 font-medium text-gray-800">
                  {acc.bandHolderName}
                </td>
                <td className="px-6 py-4">{acc.accountType}</td>
                <td className="px-6 py-4 text-green-600 font-semibold">
                  ₹ {acc.balance}
                </td>
                <td className="px-6 py-4">{acc.openDate}</td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-6">

        <button
          className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 disabled:opacity-50"
          disabled={page === 0}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>

        <span className="text-gray-700 font-medium">
          Page {page + 1} of {totalPages}
        </span>

        <button
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50"
          disabled={page === totalPages - 1}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>

      </div>

    </div>
  );
};

export default ViewAllAccount;
