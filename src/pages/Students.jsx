import React, {
  useContext,
  useState,
} from "react";

import {
  Users,
  UserPlus,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";

import StudentContext from "../context/StudentContext";

import StudentFilters from "../components/students/StudentFilters";
import StudentList from "../components/students/StudentList";


const Students = () => {

  // =========================
  // STUDENT CONTEXT
  // =========================

  const {
    students,
    setStudents,
  } = useContext(StudentContext);


  // =========================
  // FILTER STATES
  // =========================

  const [searchTerm, setSearchTerm] =
    useState("");

  const [selectedCourse, setSelectedCourse] =
    useState("All");

  const [sortOption, setSortOption] =
    useState("default");


  // =========================
  // DELETE STUDENT
  // =========================

  function handleDeleteStudent(id) {

    const updatedStudents =
      students.filter(
        (student) => student.id !== id
      );

    setStudents(updatedStudents);

  }


  // =========================
  // SEARCH
  // =========================

  const search =
    searchTerm
      .toLowerCase()
      .trim();


  // =========================
  // FILTER STUDENTS
  // =========================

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


  // =========================
  // SORT STUDENTS
  // =========================

  const sortedStudents =
    [...filteredStudents];


  // Name A-Z

  if (sortOption === "nameAsc") {

    sortedStudents.sort(
      (a, b) =>
        a.name.localeCompare(b.name)
    );

  }


  // Name Z-A

  if (sortOption === "nameDesc") {

    sortedStudents.sort(
      (a, b) =>
        b.name.localeCompare(a.name)
    );

  }


  // Age Low-High

  if (sortOption === "ageAsc") {

    sortedStudents.sort(
      (a, b) =>
        Number(a.age) -
        Number(b.age)
    );

  }


  // Age High-Low

  if (sortOption === "ageDesc") {

    sortedStudents.sort(
      (a, b) =>
        Number(b.age) -
        Number(a.age)
    );

  }


  // =========================
  // UI
  // =========================

  return (

    <div
      className="
        mx-auto
        w-full
        max-w-7xl
      "
    >


      {/* ================================================= */}
      {/* PAGE HEADER */}
      {/* ================================================= */}

      <div
        className="
          relative
          mb-6
          overflow-hidden
          rounded-2xl
          border
          border-gray-200
          bg-white
          p-5
          shadow-sm

          transition-colors
          duration-300

          dark:border-slate-700
          dark:bg-slate-900

          sm:p-6
          lg:p-7
        "
      >


        {/* Decorative Circle */}

        <div
          className="
            pointer-events-none
            absolute
            -right-16
            -top-16
            h-40
            w-40
            rounded-full
            bg-blue-500/10
            blur-2xl

            dark:bg-blue-500/10
          "
        />


        <div
          className="
            pointer-events-none
            absolute
            -bottom-20
            right-24
            h-32
            w-32
            rounded-full
            bg-purple-500/5
            blur-2xl
          "
        />


        {/* Header Content */}

        <div
          className="
            relative
            flex
            flex-col
            gap-5

            lg:flex-row
            lg:items-center
            lg:justify-between
          "
        >


          {/* ================= LEFT ================= */}

          <div>


            {/* Label */}

            <div
              className="
                inline-flex
                items-center
                gap-2
                rounded-full
                bg-blue-50
                px-3
                py-1.5
                text-xs
                font-semibold
                text-blue-600

                dark:bg-blue-500/10
                dark:text-blue-400
              "
            >

              <Users size={14} />

              Student Management

            </div>


            {/* Title */}

            <h1
              className="
                mt-3
                text-2xl
                font-bold
                tracking-tight
                text-gray-900

                dark:text-white

                sm:text-3xl
                lg:text-4xl
              "
            >
              Students
            </h1>


            {/* Description */}

            <p
              className="
                mt-2
                max-w-xl
                text-sm
                leading-6
                text-gray-500

                dark:text-gray-400

                sm:text-base
              "
            >
              Search, filter, view and manage all
              students from one place.
            </p>

          </div>


          {/* ================= RIGHT ================= */}

          <div
            className="
              flex
              flex-col
              gap-3

              sm:flex-row
              lg:items-center
            "
          >


            {/* TOTAL STUDENTS */}

            <div
              className="
                flex
                items-center
                gap-3
                rounded-xl
                border
                border-gray-200
                bg-gray-50
                px-4
                py-3

                dark:border-slate-700
                dark:bg-slate-800
              "
            >


              {/* Icon */}

              <div
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-lg
                  bg-blue-100
                  text-blue-600

                  dark:bg-blue-500/10
                  dark:text-blue-400
                "
              >

                <Users size={18} />

              </div>


              {/* Count */}

              <div>

                <p
                  className="
                    text-xs
                    text-gray-400

                    dark:text-gray-500
                  "
                >
                  Total Students
                </p>


                <p
                  className="
                    text-lg
                    font-bold
                    text-gray-900

                    dark:text-white
                  "
                >
                  {students.length}
                </p>

              </div>

            </div>


            {/* ADD STUDENT BUTTON */}

            <Link
              to="/addstudent"
              className="
                inline-flex
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-blue-600
                px-5
                py-3
                text-sm
                font-semibold
                text-white
                shadow-sm

                transition-all
                duration-200

                hover:-translate-y-0.5
                hover:bg-blue-700
                hover:shadow-lg

                active:translate-y-0
              "
            >

              <UserPlus size={18} />

              Add Student

              <ArrowRight size={16} />

            </Link>

          </div>

        </div>

      </div>


      {/* ================================================= */}
      {/* FILTERS */}
      {/* ================================================= */}

      <StudentFilters

        searchTerm={searchTerm}

        setSearchTerm={setSearchTerm}

        selectedCourse={selectedCourse}

        setSelectedCourse={setSelectedCourse}

        sortOption={sortOption}

        setSortOption={setSortOption}

      />


      {/* ================================================= */}
      {/* STUDENT LIST */}
      {/* ================================================= */}

      <div className="mt-6">

        <StudentList

          sortedStudents={sortedStudents}

          onDelete={handleDeleteStudent}

        />

      </div>


    </div>

  );

};


export default Students;