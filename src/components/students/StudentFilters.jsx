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
    <div className="mt-6 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-gray-100 sm:p-5">

      {/* Header */}
      <div className="mb-4">

        <h2 className="text-lg font-bold text-gray-900">
          Find Students
        </h2>

        <p className="mt-1 text-sm text-gray-400">
          Search, filter and sort students
        </p>

      </div>

      {/* Filters */}
      <div className="
        grid
        grid-cols-1
        gap-3
        sm:grid-cols-2
        lg:grid-cols-3
      ">

        {/* Search */}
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
              border-gray-200
              bg-gray-50
              px-4
              py-3
              text-sm
              text-gray-800
              outline-none
              transition
              placeholder:text-gray-400
              focus:border-blue-500
              focus:bg-white
              focus:ring-2
              focus:ring-blue-100
            "
          />

        </div>

        {/* Course */}
        <select
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
          className="
            w-full
            rounded-xl
            border
            border-gray-200
            bg-gray-50
            px-4
            py-3
            text-sm
            text-gray-800
            outline-none
            transition
            focus:border-blue-500
            focus:ring-2
            focus:ring-blue-100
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

        {/* Sort */}
        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="
            w-full
            rounded-xl
            border
            border-gray-200
            bg-gray-50
            px-4
            py-3
            text-sm
            text-gray-800
            outline-none
            transition
            focus:border-blue-500
            focus:ring-2
            focus:ring-blue-100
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