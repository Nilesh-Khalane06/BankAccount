import React from "react";

const Header = () => {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white shadow-md">
      {/* Left Side */}
      <h1 className="text-xl font-semibold text-gray-800">
        Welcome to Account Manager
      </h1>

      {/* Right Side */}
      <div className="flex items-center gap-3">
        <h2 className="text-lg font-medium text-gray-700">
          Nilesh
        </h2>

        {/* User Avatar */}
        <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold">
          N
        </div>
      </div>
    </header>
  );
};

export default Header;
