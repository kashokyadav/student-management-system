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

  const [searchTerm, setSearchTerm] =
    useState("");

  const [selectedCourse, setSelectedCourse] =
    useState("All");

  const [sortOption, setSortOption] =
    useState("default");


  // DELETE
  function handleDeleteStudent(id) {

    const updatedStudents =
      students.filter(
        (student) => student.id !== id
      );

    setStudents(updatedStudents);
  }


  // EDIT
  function handleEditStudent(student) {

    console.log(
      "Edit student:",
      student
    );

    // Later connect this to
    // Edit Student page.
  }


  // SEARCH
  const search =
    searchTerm.toLowerCase().trim();


  // FILTER
  const filteredStudents =
    students.filter((student) => {

      const matchesSearch =
        student.name
          .toLowerCase()
          .includes(search) ||

        student.course
          .toLowerCase()
          .includes(search) ||

        student.age
          .toString()
          .includes(search);


      const matchesCourse =
        selectedCourse === "All" ||

        student.course
          .toLowerCase() ===
          selectedCourse.toLowerCase();


      return (
        matchesSearch &&
        matchesCourse
      );
    });


  // SORT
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


  return (
    <div className="mx-auto w-full max-w-7xl">

      {/* Page Header */}

      <div>

        <p className="text-sm font-semibold text-blue-600">
          Student Management
        </p>

        <h1 className="mt-1 text-2xl font-bold text-gray-900 sm:text-3xl">
          Students
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Search, filter and manage students.
        </p>

      </div>


      {/* Filters */}

      <StudentFilters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedCourse={selectedCourse}
        setSelectedCourse={setSelectedCourse}
        sortOption={sortOption}
        setSortOption={setSortOption}
      />


      {/* Students */}

      <StudentList
        sortedStudents={sortedStudents}
        onDelete={handleDeleteStudent}
        onEdit={handleEditStudent}
      />

    </div>
  );
};

export default Students;