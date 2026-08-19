import React from "react";

const StudentFilters = ({
  searchTerm,
  setSearchTerm,
  selectedCourse,
  setSelectedCourse,
  sortOption,
  setSortOption,
}) => {
  return (
    <div
      className="
        mt-6
        rounded-2xl
        border
        border-gray-200
        bg-white
        p-4
        shadow-sm
        transition-colors
        duration-300

        dark:border-slate-700
        dark:bg-slate-900

        sm:p-5
      "
    >

      {/* ================= HEADER ================= */}

      <div className="mb-4">

        <h2
          className="
            text-lg
            font-bold
            text-gray-900

            dark:text-white
          "
        >
          Find Students
        </h2>

        <p
          className="
            mt-1
            text-sm
            text-gray-400

            dark:text-gray-400
          "
        >
          Search, filter and sort students
        </p>

      </div>


      {/* ================= FILTERS ================= */}

      <div
        className="
          grid
          grid-cols-1
          gap-3

          sm:grid-cols-2
          lg:grid-cols-3
        "
      >

        {/* ================= SEARCH ================= */}

        <div className="sm:col-span-2 lg:col-span-1">

          <input
            type="text"
            placeholder="Search students..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="
              w-full
              rounded-xl
              border
              border-gray-300
              bg-gray-50
              px-4
              py-3
              text-sm
              text-gray-900
              outline-none

              placeholder:text-gray-400

              transition-all
              duration-300

              focus:border-blue-500
              focus:ring-2
              focus:ring-blue-500/20

              dark:border-slate-600
              dark:bg-slate-800
              dark:text-white
              dark:placeholder:text-gray-500

              dark:focus:border-blue-500
            "
          />

        </div>


        {/* ================= COURSE ================= */}

        <select
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
          className="
            w-full
            rounded-xl
            border
            border-gray-300
            bg-gray-50
            px-4
            py-3
            text-sm
            text-gray-900
            outline-none

            transition-all
            duration-300

            focus:border-blue-500
            focus:ring-2
            focus:ring-blue-500/20

            dark:border-slate-600
            dark:bg-slate-800
            dark:text-white

            dark:focus:border-blue-500
          "
        >

          <option value="All">
            All Courses
          </option>

          <option value="react">
            React
          </option>

          <option value="python">
            Python
          </option>

          <option value="java">
            Java
          </option>

          <option value="mern stack">
            MERN Stack
          </option>

        </select>


        {/* ================= SORT ================= */}

        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="
            w-full
            rounded-xl
            border
            border-gray-300
            bg-gray-50
            px-4
            py-3
            text-sm
            text-gray-900
            outline-none

            transition-all
            duration-300

            focus:border-blue-500
            focus:ring-2
            focus:ring-blue-500/20

            dark:border-slate-600
            dark:bg-slate-800
            dark:text-white

            dark:focus:border-blue-500
          "
        >

          <option value="default">
            Sort By
          </option>

          <option value="nameAsc">
            Name (A-Z)
          </option>

          <option value="nameDesc">
            Name (Z-A)
          </option>

          <option value="ageAsc">
            Age (Low-High)
          </option>

          <option value="ageDesc">
            Age (High-Low)
          </option>

        </select>

      </div>

    </div>
  );
};

export default StudentFilters;