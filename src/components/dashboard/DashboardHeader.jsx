import React from "react";
import { Bell, Search, UserCircle } from "lucide-react";

const DashboardHeader = () => {
  return (
    <div
      className="
        mb-6
        flex
        flex-col
        gap-4
        rounded-2xl
        border
        border-gray-200
        bg-white
        p-4
        shadow-sm

        sm:p-5
        lg:flex-row
        lg:items-center
        lg:justify-between

        dark:border-slate-700
        dark:bg-slate-900

        transition-colors
        duration-300
      "
    >

      {/* Left Section */}
      <div>
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
          Welcome back 👋
        </p>

        <h1
          className="
            mt-1
            text-2xl
            font-bold
            text-gray-900

            sm:text-3xl

            dark:text-white
          "
        >
          Student Management Dashboard
        </h1>

        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Manage students, courses and academic information.
        </p>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2 sm:gap-3">

        {/* Search */}
        <button
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-xl
            border
            border-gray-200
            bg-gray-50
            text-gray-600
            transition

            hover:bg-gray-100

            dark:border-slate-700
            dark:bg-slate-800
            dark:text-gray-300
            dark:hover:bg-slate-700
          "
          title="Search"
        >
          <Search size={19} />
        </button>

        {/* Notification */}
        <button
          className="
            relative
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-xl
            border
            border-gray-200
            bg-gray-50
            text-gray-600
            transition

            hover:bg-gray-100

            dark:border-slate-700
            dark:bg-slate-800
            dark:text-gray-300
            dark:hover:bg-slate-700
          "
          title="Notifications"
        >
          <Bell size={19} />

          {/* Notification dot */}
          <span
            className="
              absolute
              right-2
              top-2
              h-2
              w-2
              rounded-full
              bg-red-500
            "
          />
        </button>

        {/* User */}
        <div
          className="
            flex
            items-center
            gap-2
            rounded-xl
            border
            border-gray-200
            bg-gray-50
            px-3
            py-2

            dark:border-slate-700
            dark:bg-slate-800
          "
        >
          <UserCircle
            size={24}
            className="text-blue-600 dark:text-blue-400"
          />

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-gray-900 dark:text-white">
              Admin
            </p>

            <p className="text-xs text-gray-500 dark:text-gray-400">
              Administrator
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DashboardHeader;