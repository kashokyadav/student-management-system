import React from "react";
import { GraduationCap, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer
      className="
        border-t
        border-gray-200
        bg-white
        px-4
        py-6
        dark:border-slate-700
        dark:bg-slate-900
        transition-colors
        duration-300
      "
    >
      <div className="mx-auto max-w-7xl">

        {/* Main Footer */}
        <div
          className="
            flex
            flex-col
            items-center
            gap-4
            text-center

            sm:flex-row
            sm:justify-between
            sm:text-left
          "
        >

          {/* Brand */}
          <div className="flex items-center gap-2">

            <div
              className="
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-lg
                bg-blue-600
                text-white
              "
            >
              <GraduationCap size={20} />
            </div>

            <div>
              <p className="font-semibold text-gray-900 dark:text-white">
                Student Management
              </p>

              <p className="text-xs text-gray-500 dark:text-gray-400">
                Manage students easily
              </p>
            </div>

          </div>


          {/* Copyright */}
          <p className="text-sm text-gray-500 dark:text-gray-400">
            © {new Date().getFullYear()} Student Management System
          </p>


          {/* GitHub + React */}
          <div className="flex items-center gap-4">

            <a
              href="https://github.com/kashokyadav/student-management-system"
              target="_blank"
              rel="noopener noreferrer"
              className="
                text-sm
                font-medium
                text-gray-500
                transition
                hover:text-blue-600
                dark:text-gray-400
                dark:hover:text-blue-400
              "
            >
              GitHub
            </a>

            <p
              className="
                hidden
                items-center
                gap-1
                text-sm
                text-gray-500
                md:flex
                dark:text-gray-400
              "
            >
              Built with
              <Heart
                size={15}
                className="fill-red-500 text-red-500"
              />
              React
            </p>

          </div>

        </div>


        {/* Learning Project Note */}
        <div
          className="
            mt-5
            border-t
            border-gray-100
            pt-4
            text-center
            dark:border-slate-800
          "
        >
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Built with React while learning and exploring modern frontend
            development.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;