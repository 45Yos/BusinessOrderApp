import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-64 bg-white shadow-md h-screen p-6">
      <h2 className="text-xl font-bold mb-6">Menu</h2>
      <ul>
        <li className="mb-4">
          <Link to="/" className="text-blue-500 hover:underline">Orders</Link>
        </li>
        <li className="mb-4">
          <Link to="/new" className="text-blue-500 hover:underline">New Order</Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
