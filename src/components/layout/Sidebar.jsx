import React from "react";
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  UserPlus,
  Settings,
} from "lucide-react";

const Sidebar = () => {

  const links = [
    {
      name: "Dashboard",
      path: "/",
      icon: LayoutDashboard,
    },
    {
      name: "Students",
      path: "/students",
      icon: Users,
    },
    {
      name: "Add Student",
      path: "/addstudent",
      icon: UserPlus,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: Settings,
    },
  ];

  return (
          <aside
        className="
          hidden
          w-64
          shrink-0
          border-r
          border-gray-200
          bg-white

          dark:border-slate-800
          dark:bg-slate-900

          lg:block
        "
      >

      <div className="sticky top-16 h-[calc(100vh-64px)] p-4">

        <nav className="space-y-2">

          {links.map((link) => {

            const Icon = link.icon;

            return (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `
                  flex
                  items-center
                  gap-3
                  rounded-xl
                  px-4
                  py-3
                  text-sm
                  font-medium
                  transition
                  ${
                    isActive
                      ? "bg-blue-50 text-blue-600"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }
                  `
                }
              >
                <Icon size={19} />

                <span>
                  {link.name}
                </span>

              </NavLink>
            );
          })}

        </nav>

      </div>

    </aside>
  );
};

export default Sidebar;