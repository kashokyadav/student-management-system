import React from "react";
import { Link } from "react-router-dom";

const DashboardHeader = () => {
  return (
    <div className="
      flex
      flex-col
      gap-5
      rounded-2xl
      bg-white
      p-5
      shadow-sm
      ring-1
      ring-gray-100
      sm:p-6
      md:flex-row
      md:items-center
      md:justify-between
    ">

      <div className="min-w-0">

        <p className="text-sm font-semibold text-blue-600">
          Student Management
        </p>

        <h1 className="mt-1 text-2xl font-bold text-gray-900 sm:text-3xl">
          Dashboard
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Manage students and monitor your academic data.
        </p>

      </div>

      <Link
        to="/addstudent"
        className="
          inline-flex
          w-full
          items-center
          justify-center
          rounded-xl
          bg-blue-600
          px-5
          py-3
          text-sm
          font-semibold
          text-white
          transition
          hover:bg-blue-700
          sm:w-auto
        "
      >
        + Add Student
      </Link>

    </div>
  );
};

export default DashboardHeader;