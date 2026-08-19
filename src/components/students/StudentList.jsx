import React from "react";
import { Link } from "react-router-dom";
import { Users, UserPlus } from "lucide-react";

import StudentCard from "../StudentCard";

const StudentList = ({
  sortedStudents,
  onDelete,
  onEdit,
}) => {

  // =========================================
  // NO STUDENTS
  // =========================================

  if (sortedStudents.length === 0) {

    return (
      <div
        className="
          mt-6
          rounded-2xl
          border
          border-dashed
          border-gray-300
          bg-white
          px-5
          py-12
          text-center
          shadow-sm

          dark:border-slate-700
          dark:bg-slate-900
        "
      >

        {/* Icon */}

        <div
          className="
            mx-auto
            flex
            h-16
            w-16
            items-center
            justify-center
            rounded-2xl
            bg-blue-50
            text-blue-600

            dark:bg-blue-500/10
            dark:text-blue-400
          "
        >
          <Users size={30} />
        </div>


        {/* Title */}

        <h2
          className="
            mt-5
            text-xl
            font-bold
            text-gray-900

            dark:text-white
          "
        >
          No Students Found
        </h2>


        {/* Description */}

        <p
          className="
            mx-auto
            mt-2
            max-w-md
            text-sm
            leading-6
            text-gray-500

            dark:text-gray-400
          "
        >
          There are no students to display.
          Add a new student to get started.
        </p>


        {/* Add Student */}

        <Link
          to="/addstudent"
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
            shadow-lg
            shadow-blue-600/20
            transition
            hover:bg-blue-700
            active:scale-95
          "
        >
          <UserPlus size={17} />
          Add Student
        </Link>

      </div>
    );
  }


  // =========================================
  // STUDENT LIST
  // =========================================

  return (
    <div
      className="
        mt-6
        grid
        grid-cols-1
        gap-5

        sm:grid-cols-2
        lg:grid-cols-3
      "
    >

      {sortedStudents.map((student) => (

        <StudentCard
          key={student.id}
          student={student}
          id={student.id}
          name={student.name}
          course={student.course}
          age={student.age}
          onDelete={onDelete}
          onEdit={onEdit}
        />

      ))}

    </div>
  );
};

export default StudentList;