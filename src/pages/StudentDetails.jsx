import React from "react";
import { Link, useParams } from "react-router-dom";
import { useContext } from "react";
import {
  ArrowLeft,
  User,
  GraduationCap,
  Calendar,
  Hash,
  Pencil,
  Trash2,
} from "lucide-react";

import StudentContext from "../context/StudentContext";

const StudentDetails = () => {
  const { id } = useParams();

  const { students, setStudents } = useContext(StudentContext);

  const student = students.find(
    (student) => student.id.toString() === id
  );

  // Student not found
  if (!student) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">

        <div
          className="
            w-full
            max-w-md
            rounded-2xl
            border
            border-gray-200
            bg-white
            p-8
            text-center
            shadow-sm

            dark:border-slate-700
            dark:bg-slate-900
          "
        >

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-500/10">
            <User size={30} />
          </div>

          <h2 className="mt-5 text-2xl font-bold text-gray-900 dark:text-white">
            Student Not Found
          </h2>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            The student you are looking for does not exist.
          </p>

          <Link
            to="/students"
            className="
              mt-6
              inline-flex
              items-center
              gap-2
              rounded-xl
              bg-blue-600
              px-5
              py-3
              text-sm
              font-semibold
              text-white
              transition
              hover:bg-blue-700
            "
          >
            <ArrowLeft size={18} />
            Back to Students
          </Link>

        </div>

      </div>
    );
  }

  const handleDelete = () => {
    const updatedStudents = students.filter(
      (item) => item.id !== student.id
    );

    setStudents(updatedStudents);
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-2 py-4 sm:px-4 sm:py-8">

      {/* ================= BACK BUTTON ================= */}

      <Link
        to="/students"
        className="
          mb-6
          inline-flex
          items-center
          gap-2
          rounded-xl
          px-3
          py-2
          text-sm
          font-medium
          text-gray-500
          transition

          hover:bg-gray-100
          hover:text-blue-600

          dark:text-gray-400
          dark:hover:bg-slate-800
          dark:hover:text-blue-400
        "
      >
        <ArrowLeft size={18} />
        Back to Students
      </Link>


      {/* ================= PROFILE CARD ================= */}

      <div
        className="
          overflow-hidden
          rounded-3xl
          border
          border-gray-200
          bg-white
          shadow-sm

          dark:border-slate-700
          dark:bg-slate-900
        "
      >

        {/* ================= TOP SECTION ================= */}

        <div
          className="
            relative
            bg-gradient-to-r
            from-blue-600
            via-indigo-600
            to-purple-600
            px-6
            py-10
            sm:px-10
          "
        >

          <div className="flex flex-col items-center gap-5 sm:flex-row">

            {/* Avatar */}

            <div
              className="
                flex
                h-24
                w-24
                shrink-0
                items-center
                justify-center
                rounded-3xl
                bg-white/20
                text-4xl
                font-bold
                text-white
                ring-4
                ring-white/20
                backdrop-blur
              "
            >
              {student.name.charAt(0).toUpperCase()}
            </div>


            {/* Student information */}

            <div className="text-center sm:text-left">

              <p className="text-sm font-medium text-blue-100">
                Student Profile
              </p>

              <h1 className="mt-1 text-3xl font-bold text-white sm:text-4xl">
                {student.name}
              </h1>

              <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">

                <span
                  className="
                    rounded-full
                    bg-white/15
                    px-3
                    py-1
                    text-xs
                    font-medium
                    text-white
                    backdrop-blur
                  "
                >
                  ID: {student.id}
                </span>

                <span
                  className="
                    rounded-full
                    bg-emerald-400/20
                    px-3
                    py-1
                    text-xs
                    font-semibold
                    text-emerald-100
                  "
                >
                  Active
                </span>

              </div>

            </div>

          </div>

        </div>


        {/* ================= DETAILS ================= */}

        <div className="p-6 sm:p-10">

          <div className="mb-6">

            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Student Information
            </h2>

            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Basic information about this student
            </p>

          </div>


          {/* Information Grid */}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            {/* Course */}

            <div
              className="
                rounded-2xl
                border
                border-gray-200
                bg-gray-50
                p-5

                dark:border-slate-700
                dark:bg-slate-800
              "
            >

              <div className="flex items-center gap-3">

                <div
                  className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-xl
                    bg-blue-100
                    text-blue-600

                    dark:bg-blue-500/10
                    dark:text-blue-400
                  "
                >
                  <GraduationCap size={22} />
                </div>

                <div>

                  <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                    Course
                  </p>

                  <p className="mt-1 text-lg font-bold capitalize text-gray-900 dark:text-white">
                    {student.course}
                  </p>

                </div>

              </div>

            </div>


            {/* Age */}

            <div
              className="
                rounded-2xl
                border
                border-gray-200
                bg-gray-50
                p-5

                dark:border-slate-700
                dark:bg-slate-800
              "
            >

              <div className="flex items-center gap-3">

                <div
                  className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-xl
                    bg-purple-100
                    text-purple-600

                    dark:bg-purple-500/10
                    dark:text-purple-400
                  "
                >
                  <Calendar size={21} />
                </div>

                <div>

                  <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                    Age
                  </p>

                  <p className="mt-1 text-lg font-bold text-gray-900 dark:text-white">
                    {student.age} years
                  </p>

                </div>

              </div>

            </div>


            {/* Student ID */}

            <div
              className="
                rounded-2xl
                border
                border-gray-200
                bg-gray-50
                p-5

                dark:border-slate-700
                dark:bg-slate-800
              "
            >

              <div className="flex items-center gap-3">

                <div
                  className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-xl
                    bg-amber-100
                    text-amber-600

                    dark:bg-amber-500/10
                    dark:text-amber-400
                  "
                >
                  <Hash size={21} />
                </div>

                <div className="min-w-0">

                  <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                    Student ID
                  </p>

                  <p className="mt-1 truncate text-sm font-bold text-gray-900 dark:text-white">
                    {student.id}
                  </p>

                </div>

              </div>

            </div>


            {/* Status */}

            <div
              className="
                rounded-2xl
                border
                border-gray-200
                bg-gray-50
                p-5

                dark:border-slate-700
                dark:bg-slate-800
              "
            >

              <div className="flex items-center gap-3">

                <div
                  className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-xl
                    bg-emerald-100
                    text-emerald-600

                    dark:bg-emerald-500/10
                    dark:text-emerald-400
                  "
                >
                  <User size={21} />
                </div>

                <div>

                  <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                    Status
                  </p>

                  <p className="mt-1 text-lg font-bold text-emerald-600 dark:text-emerald-400">
                    Active
                  </p>

                </div>

              </div>

            </div>

          </div>


          {/* ================= ACTIONS ================= */}

          <div
            className="
              mt-8
              flex
              flex-col
              gap-3
              border-t
              border-gray-200
              pt-6

              dark:border-slate-700

              sm:flex-row
            "
          >

            <Link
              to="/students"
              className="
                inline-flex
                flex-1
                items-center
                justify-center
                gap-2
                rounded-xl
                border
                border-gray-200
                px-5
                py-3
                text-sm
                font-semibold
                text-gray-700
                transition

                hover:bg-gray-100

                dark:border-slate-700
                dark:text-gray-300
                dark:hover:bg-slate-800
              "
            >
              <ArrowLeft size={18} />
              Back
            </Link>


            {/* Edit */}

            <Link
              to={`/addstudent?edit=${student.id}`}
              className="
                inline-flex
                flex-1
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
                transition

                hover:bg-blue-700
              "
            >
              <Pencil size={18} />
              Edit Student
            </Link>


            {/* Delete */}

            <button
              type="button"
              onClick={handleDelete}
              className="
                inline-flex
                flex-1
                items-center
                justify-center
                gap-2
                rounded-xl
                border
                border-red-200
                bg-red-50
                px-5
                py-3
                text-sm
                font-semibold
                text-red-600
                transition

                hover:bg-red-100

                dark:border-red-500/20
                dark:bg-red-500/10
                dark:text-red-400
                dark:hover:bg-red-500/20
              "
            >
              <Trash2 size={18} />
              Delete
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default StudentDetails;