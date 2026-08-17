import React from 'react'

const StudentFilters = ({
    searchTerm,
    setSearchTerm,
    selectedCourse,
    setSelectedCourse,
    sortOption,
    setSortOption,
    }) => {




  return (
    <div>

      <div className='p-3 flex gap-2 '> 
        <input
          type="text"
          placeholder="Search by Name, Course or Age..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="bg-white text-black border border-gray-400 rounded p-2 w-80 mb-6"
        />

        <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="bg-white text-black border rounded p-2 mb-6"
        >
            <option value="All">All Courses</option>
            <option value="react">React</option>
            <option value="python">Python</option>
            <option value="java">Java</option>
            <option value="mern stack">MERN Stack</option>
        </select>

        <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="bg-white text-black border rounded p-2 mb-6"
        >
            <option value="default">Sort By</option>
            <option value="nameAsc">Name (A-Z)</option>
            <option value="nameDesc">Name (Z-A)</option>
            <option value="ageAsc">Age (Low-High)</option>
            <option value="ageDesc">Age (High-Low)</option>
        </select>

      </div>

    </div>
  )
}

export default StudentFilters
