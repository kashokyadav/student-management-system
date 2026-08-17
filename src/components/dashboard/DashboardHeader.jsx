import React from 'react'
import { Link } from "react-router-dom";
import {
  Bell,
  Settings,
  UserCircle,
  Plus,
} from "lucide-react";



const DashboardHeader = ({
  title,
  subtitle,
}) => {


  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });


  return (
    <div className="flex flex-col md:flex-row justify-between items-center bg-white shadow-md rounded-xl p-6 mb-6">

      {/* Left Section */}

      <div>

        <h1 className="text-3xl font-bold text-gray-800">
          {title}
        </h1>

        <p className="text-gray-700 font-bold mt-2">
          {subtitle}
        </p>
        <p className="text-sm text-black font-medium mt-2">
          {today}
        </p>

      </div>

      {/* Right Section */}

      <div className="flex items-center gap-4">

        <Bell
          size={22}
          className="cursor-pointer text-gray-600 hover:text-blue-600"
        />

        <Settings
          size={22}
          className="cursor-pointer text-gray-600 hover:text-blue-600"
        />

        <UserCircle
          size={28}
          className="cursor-pointer text-gray-600 hover:text-blue-600"
        />

        <Link
          to="/addstudent"
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
        >
          <Plus size={18} />
          Add Student
        </Link>

      </div>




    </div>
  );
};

export default DashboardHeader;