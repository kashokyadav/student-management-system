import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Menu,
  X,
  GraduationCap,
  Bell,
  User,
  LayoutDashboard,
  Users,
  UserPlus,
  Settings,
  ChevronDown,
} from "lucide-react";

const Navbar = () => {

  const [userName, setUserName] = useState("");
  const [nameInput, setNameInput] = useState("");

  const [isTransitioning, setIsTransitioning] = useState(false);

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  // =========================
  // SAVE NAME
  // =========================

  const handleNameSubmit = (e) => {
    e.preventDefault();

    const trimmedName = nameInput.trim();

    if (!trimmedName) {
      return;
    }

    // Start animation
    setIsTransitioning(true);

    // Set user's name
    setUserName(trimmedName);

    // Finish animation after 1.5 seconds
    setTimeout(() => {
      setIsTransitioning(false);
    }, 1500);
  };


  return (
    <>

      {/* ================================================= */}
      {/* WELCOME NAME MODAL */}
      {/* ================================================= */}

      {!userName && (

        <div
          className="
            fixed
            inset-0
            z-[100]
            flex
            items-center
            justify-center
            bg-black/70
            p-4
            backdrop-blur-sm
          "
        >

          <div
            className="
              w-full
              max-w-md
              rounded-2xl
              border
              border-gray-200
              bg-white
              p-6
              shadow-2xl

              dark:border-slate-700
              dark:bg-slate-900

              sm:p-8
            "
          >

            {/* Icon */}

            <div
              className="
                mx-auto
                flex
                h-14
                w-14
                items-center
                justify-center
                rounded-2xl
                bg-blue-600
                text-white
                shadow-lg
              "
            >
              <GraduationCap size={28} />
            </div>


            {/* Heading */}

            <div className="mt-5 text-center">

              <h2
                className="
                  text-2xl
                  font-bold
                  text-gray-900

                  dark:text-white
                "
              >
                Welcome 👋
              </h2>

              <p
                className="
                  mt-2
                  text-sm
                  leading-6
                  text-gray-500

                  dark:text-gray-400
                "
              >
                What should we call you?
              </p>

            </div>


            {/* Form */}

            <form
              onSubmit={handleNameSubmit}
              className="mt-6"
            >

              <label
                className="
                  mb-2
                  block
                  text-sm
                  font-medium
                  text-gray-700

                  dark:text-gray-300
                "
              >
                Your Name
              </label>


              <input
                type="text"
                value={nameInput}
                onChange={(e) =>
                  setNameInput(e.target.value)
                }
                placeholder="Enter your name"
                autoFocus
                className="
                  w-full
                  rounded-xl
                  border
                  border-gray-300
                  bg-white
                  px-4
                  py-3
                  text-gray-900
                  outline-none

                  placeholder:text-gray-400

                  focus:border-blue-500
                  focus:ring-4
                  focus:ring-blue-500/10

                  dark:border-slate-600
                  dark:bg-slate-800
                  dark:text-white
                  dark:placeholder:text-gray-500
                "
              />


              {/* Continue */}

              <button
                type="submit"
                disabled={!nameInput.trim()}
                className="
                  mt-4
                  w-full
                  rounded-xl
                  bg-blue-600
                  px-5
                  py-3
                  text-sm
                  font-semibold
                  text-white

                  transition-all
                  duration-200

                  hover:bg-blue-700
                  hover:shadow-lg

                  disabled:cursor-not-allowed
                  disabled:opacity-50
                "
              >
                Continue
              </button>

            </form>

          </div>

        </div>

      )}



      {/* ================================================= */}
      {/* WELCOME TRANSITION */}
      {/* ================================================= */}

      {isTransitioning && (
        <div
          className="
            fixed
            inset-0
            z-[200]
            flex
            items-center
            justify-center
            bg-slate-950
            text-white
          "
        >

          <div
            className="
              flex
              flex-col
              items-center
              text-center
              animate-[fadeIn_0.5s_ease-out]
            "
          >

            {/* Logo */}

            <div
              className="
                flex
                h-20
                w-20
                items-center
                justify-center
                rounded-3xl
                bg-blue-600
                shadow-2xl
                shadow-blue-600/30

                animate-[scaleIn_0.6s_ease-out]
              "
            >
              <GraduationCap size={40} />
            </div>


            {/* Welcome */}

            <h1
              className="
                mt-6
                text-3xl
                font-bold
                animate-[slideUp_0.7s_ease-out]
                sm:text-4xl
              "
            >
              Welcome, {userName}! 👋
            </h1>


            {/* Subtitle */}

            <p
              className="
                mt-3
                text-sm
                text-slate-400
                animate-[slideUp_0.9s_ease-out]
                sm:text-base
              "
            >
              Preparing your Student Management Dashboard...
            </p>


            {/* Loading dots */}

            <div className="mt-8 flex gap-2">

              <span
                className="
                  h-2.5
                  w-2.5
                  rounded-full
                  bg-blue-500
                  animate-bounce
                "
              />

              <span
                className="
                  h-2.5
                  w-2.5
                  rounded-full
                  bg-blue-500
                  animate-bounce
                  [animation-delay:150ms]
                "
              />

              <span
                className="
                  h-2.5
                  w-2.5
                  rounded-full
                  bg-blue-500
                  animate-bounce
                  [animation-delay:300ms]
                "
              />

            </div>

          </div>

        </div>
      )}





      {/* ================================================= */}
      {/* NAVBAR */}
      {/* ================================================= */}

      <header
        className="
          sticky
          top-0
          z-50
          border-b
          border-gray-200
          bg-white

          dark:border-slate-800
          dark:bg-slate-950

          transition-colors
          duration-300
        "
      >

        <div
          className="
            flex
            h-16
            items-center
            justify-between
            px-4

            sm:px-6
            lg:px-8
          "
        >


          {/* ================================================= */}
          {/* LOGO */}
          {/* ================================================= */}

          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-3"
          >

            <div
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-xl
                bg-blue-600
                text-white
                shadow-md
              "
            >
              <GraduationCap size={21} />
            </div>


            <div className="hidden sm:block">

              <h1
                className="
                  text-sm
                  font-bold
                  text-gray-900

                  dark:text-white
                "
              >
                Student Management
              </h1>

              <p
                className="
                  text-xs
                  text-gray-400

                  dark:text-gray-500
                "
              >
                Admin Dashboard
              </p>

            </div>

          </Link>


          {/* ================================================= */}
          {/* DESKTOP NAVIGATION */}
          {/* ================================================= */}

          <nav
            className="
              hidden
              items-center
              gap-1

              lg:flex
            "
          >

            <Link
              to="/"
              className="
                flex
                items-center
                gap-2
                rounded-xl
                px-4
                py-2.5
                text-sm
                font-medium
                text-gray-500

                transition

                hover:bg-blue-50
                hover:text-blue-600

                dark:text-gray-400
                dark:hover:bg-slate-800
                dark:hover:text-blue-400
              "
            >
              <LayoutDashboard size={17} />
              Dashboard
            </Link>


            <Link
              to="/students"
              className="
                flex
                items-center
                gap-2
                rounded-xl
                px-4
                py-2.5
                text-sm
                font-medium
                text-gray-500

                transition

                hover:bg-blue-50
                hover:text-blue-600

                dark:text-gray-400
                dark:hover:bg-slate-800
                dark:hover:text-blue-400
              "
            >
              <Users size={17} />
              Students
            </Link>


            <Link
              to="/addstudent"
              className="
                flex
                items-center
                gap-2
                rounded-xl
                px-4
                py-2.5
                text-sm
                font-medium
                text-gray-500

                transition

                hover:bg-blue-50
                hover:text-blue-600

                dark:text-gray-400
                dark:hover:bg-slate-800
                dark:hover:text-blue-400
              "
            >
              <UserPlus size={17} />
              Add Student
            </Link>


            <Link
              to="/settings"
              className="
                flex
                items-center
                gap-2
                rounded-xl
                px-4
                py-2.5
                text-sm
                font-medium
                text-gray-500

                transition

                hover:bg-blue-50
                hover:text-blue-600

                dark:text-gray-400
                dark:hover:bg-slate-800
                dark:hover:text-blue-400
              "
            >
              <Settings size={17} />
              Settings
            </Link>

          </nav>


          {/* ================================================= */}
          {/* RIGHT SIDE */}
          {/* ================================================= */}

          <div className="flex items-center gap-2">


            {/* Notification */}

            <button
              type="button"
              className="
                relative
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-xl
                text-gray-500

                hover:bg-gray-100

                dark:text-gray-400
                dark:hover:bg-slate-800
              "
            >

              <Bell size={19} />

              <span
                className="
                  absolute
                  right-2
                  top-2
                  h-2
                  w-2
                  rounded-full
                  bg-red-500
                  ring-2
                  ring-white

                  dark:ring-slate-950
                "
              />

            </button>


            {/* ================================================= */}
            {/* PROFILE */}
            {/* ================================================= */}

            <div className="relative">


              <button
                type="button"
                onClick={() =>
                  setProfileOpen(!profileOpen)
                }
                className="
                  flex
                  items-center
                  gap-2
                  rounded-xl
                  p-1.5
                  pr-2

                  transition

                  hover:bg-gray-100

                  dark:hover:bg-slate-800
                "
              >

                {/* Avatar */}

                <div
                  className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-full
                    bg-gradient-to-br
                    from-blue-500
                    to-indigo-600
                    text-sm
                    font-bold
                    text-white
                    shadow-md
                  "
                >
                  {userName
                    ? userName
                        .charAt(0)
                        .toUpperCase()
                    : "A"}
                </div>


                {/* Name */}

                <div className="hidden text-left sm:block">

                  <p
                    className="
                      max-w-[120px]
                      truncate
                      text-sm
                      font-semibold
                      text-gray-900

                      dark:text-white
                    "
                  >
                    {userName || "Admin"}
                  </p>

                  <p
                    className="
                      text-xs
                      text-gray-400

                      dark:text-gray-500
                    "
                  >
                    Administrator
                  </p>

                </div>


                <ChevronDown
                  size={16}
                  className="
                    hidden
                    text-gray-400
                    transition-transform
                    sm:block
                  "
                />

              </button>


              {/* Dropdown */}

              {profileOpen && (

                <div
                  className="
                    absolute
                    right-0
                    mt-2
                    w-56
                    overflow-hidden
                    rounded-xl
                    border
                    border-gray-200
                    bg-white
                    p-2
                    shadow-xl

                    dark:border-slate-700
                    dark:bg-slate-900
                  "
                >

                  <div className="px-3 py-2">

                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      {userName}
                    </p>

                    <p className="text-xs text-gray-400">
                      Administrator
                    </p>

                  </div>


                  <div className="my-1 border-t border-gray-100 dark:border-slate-700" />


                  <Link
                    to="/settings"
                    onClick={() =>
                      setProfileOpen(false)
                    }
                    className="
                      flex
                      items-center
                      gap-2
                      rounded-lg
                      px-3
                      py-2.5
                      text-sm
                      text-gray-600

                      hover:bg-gray-100

                      dark:text-gray-300
                      dark:hover:bg-slate-800
                    "
                  >
                    <Settings size={16} />
                    Settings
                  </Link>

                </div>

              )}

            </div>


            {/* ================================================= */}
            {/* MOBILE MENU */}
            {/* ================================================= */}

            <button
              type="button"
              onClick={() =>
                setMenuOpen(!menuOpen)
              }
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-xl
                text-gray-600

                hover:bg-gray-100

                dark:text-gray-300
                dark:hover:bg-slate-800

                lg:hidden
              "
            >

              {menuOpen
                ? <X size={21} />
                : <Menu size={21} />
              }

            </button>

          </div>

        </div>


        {/* ================================================= */}
        {/* MOBILE NAVIGATION */}
        {/* ================================================= */}

        {menuOpen && (

          <div
            className="
              border-t
              border-gray-200
              bg-white
              p-3

              dark:border-slate-800
              dark:bg-slate-950

              lg:hidden
            "
          >

            <nav className="space-y-1">

              <Link
                to="/"
                onClick={() =>
                  setMenuOpen(false)
                }
                className="
                  flex
                  items-center
                  gap-3
                  rounded-xl
                  px-4
                  py-3
                  text-sm
                  font-medium
                  text-gray-600

                  hover:bg-blue-50
                  hover:text-blue-600

                  dark:text-gray-300
                  dark:hover:bg-slate-800
                  dark:hover:text-blue-400
                "
              >
                <LayoutDashboard size={18} />
                Dashboard
              </Link>


              <Link
                to="/students"
                onClick={() =>
                  setMenuOpen(false)
                }
                className="
                  flex
                  items-center
                  gap-3
                  rounded-xl
                  px-4
                  py-3
                  text-sm
                  font-medium
                  text-gray-600

                  hover:bg-blue-50
                  hover:text-blue-600

                  dark:text-gray-300
                  dark:hover:bg-slate-800
                  dark:hover:text-blue-400
                "
              >
                <Users size={18} />
                Students
              </Link>


              <Link
                to="/addstudent"
                onClick={() =>
                  setMenuOpen(false)
                }
                className="
                  flex
                  items-center
                  gap-3
                  rounded-xl
                  px-4
                  py-3
                  text-sm
                  font-medium
                  text-gray-600

                  hover:bg-blue-50
                  hover:text-blue-600

                  dark:text-gray-300
                  dark:hover:bg-slate-800
                  dark:hover:text-blue-400
                "
              >
                <UserPlus size={18} />
                Add Student
              </Link>


              <Link
                to="/settings"
                onClick={() =>
                  setMenuOpen(false)
                }
                className="
                  flex
                  items-center
                  gap-3
                  rounded-xl
                  px-4
                  py-3
                  text-sm
                  font-medium
                  text-gray-600

                  hover:bg-blue-50
                  hover:text-blue-600

                  dark:text-gray-300
                  dark:hover:bg-slate-800
                  dark:hover:text-blue-400
                "
              >
                <Settings size={18} />
                Settings
              </Link>

            </nav>

          </div>

        )}

      </header>

    </>
  );
};

export default Navbar;