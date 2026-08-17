import React from 'react'
import { Link } from "react-router-dom";
const Sidebar = () => {

  return (
    <aside className="w-64 bg-gray-800 text-white p-5">

      <h2 className="text-xl font-bold mb-6">
        Menu
      </h2>

      <ul className="space-y-4">

        <li className="hover:text-yellow-300 cursor-pointer">
          <Link to="/">Dashboard</Link>
        </li>

        <li className="hover:text-yellow-300 cursor-pointer">
          <Link to="/students">Students</Link>
        </li>

        <li className="hover:text-yellow-300 cursor-pointer">
          <Link to="/addstudent">AddStudent </Link>
        </li>

        <li className="hover:text-yellow-300 cursor-pointer">
          <Link to="/settings">Settings</Link>
        </li>

      </ul>

    </aside>
  );

}

export default Sidebar
