import React, {
  useContext,
  useState,
} from "react";

import StudentContext from "../context/StudentContext";

import StudentFilters from "../components/students/StudentFilters";
import StudentList from "../components/students/StudentList";

const Students = () => {

  const {
    students,
    setStudents,
  } = useContext(StudentContext);


  // =========================================
  // FILTER STATES
  // =========================================

  const [searchTerm, setSearchTerm] =
    useState("");

  const [selectedCourse, setSelectedCourse] =
    useState("All");

  const [sortOption, setSortOption] =
    useState("default");


  // =========================================
  // DELETE
  // =========================================

  const handleDeleteStudent = (id) => {

    setStudents((currentStudents) =>
      currentStudents.filter(
        (student) => student.id !== id
      )
    );
  };


  // =========================================
  // EDIT
  // =========================================

  const handleEditStudent = (student) => {

    console.log(
      "Edit student:",
      student
    );

    // Your StudentCard can navigate
    // to the edit page.
  };


  // =========================================
  // SEARCH
  // =========================================

  const search =
    searchTerm.toLowerCase().trim();


  // =========================================
  // FILTER
  // =========================================

  const filteredStudents =
    students.filter((student) => {

      const studentName =
        student.name?.toLowerCase() || "";

      const studentCourse =
        student.course?.toLowerCase() || "";

      const studentAge =
        student.age?.toString() || "";


      const matchesSearch =
        studentName.includes(search) ||
        studentCourse.includes(search) ||
        studentAge.includes(search);


      const matchesCourse =
        selectedCourse === "All" ||
        studentCourse ===
          selectedCourse.toLowerCase();


      return (
        matchesSearch &&
        matchesCourse
      );
    });


  // =========================================
  // SORT
  // =========================================

  const sortedStudents =
    [...filteredStudents];


  if (sortOption === "nameAsc") {

    sortedStudents.sort(
      (a, b) =>
        a.name.localeCompare(b.name)
    );

  }


  if (sortOption === "nameDesc") {

    sortedStudents.sort(
      (a, b) =>
        b.name.localeCompare(a.name)
    );

  }


  if (sortOption === "ageAsc") {

    sortedStudents.sort(
      (a, b) =>
        Number(a.age) -
        Number(b.age)
    );

  }


  if (sortOption === "ageDesc") {

    sortedStudents.sort(
      (a, b) =>
        Number(b.age) -
        Number(a.age)
    );

  }


  // =========================================
  // UI
  // =========================================

  return (
    <div
      className="
        mx-auto
        w-full
        max-w-7xl
      "
    >

      {/* PAGE HEADER */}

      <div>

        <p
          className="
            text-sm
            font-semibold
            text-blue-600
            dark:text-blue-400
          "
        >
          Student Management
        </p>


        <h1
          className="
            mt-1
            text-2xl
            font-bold
            text-gray-900

            dark:text-white

            sm:text-3xl
          "
        >
          Students
        </h1>


        <p
          className="
            mt-2
            text-sm
            text-gray-500

            dark:text-gray-400
          "
        >
          Search, filter and manage students.
        </p>

      </div>


      {/* FILTERS */}

      <StudentFilters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedCourse={selectedCourse}
        setSelectedCourse={setSelectedCourse}
        sortOption={sortOption}
        setSortOption={setSortOption}
      />


      {/* STUDENTS */}

      <StudentList
        sortedStudents={sortedStudents}
        onDelete={handleDeleteStudent}
        onEdit={handleEditStudent}
      />

    </div>
  );
};

export default Students;