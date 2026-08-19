import React from "react";
import { Link } from "react-router-dom";
import {
  Eye,
  Pencil,
  Trash2,
  GraduationCap,
  Calendar,
} from "lucide-react";

const StudentCard = ({
  id,
  name,
  course,
  age,
  student,
  onDelete,
  onEdit,
}) => {

  // Get first letter of student's name
  const initial = name?.charAt(0)?.toUpperCase() || "S";

  return (
    <div
      className="
        group
        relative
        w-full
        overflow-hidden
        rounded-2xl
        border
        border-gray-200
        bg-white
        p-5
        shadow-sm

        transition-all
        duration-300

        hover:-translate-y-1
        hover:border-blue-200
        hover:shadow-xl
        hover:shadow-blue-500/10

        dark:border-slate-700
        dark:bg-slate-900
        dark:hover:border-blue-500/40
        dark:hover:shadow-blue-500/5
      "
    >

      {/* Top Accent */}
      <div
        className="
          absolute
          left-0
          top-0
          h-1
          w-full
          bg-gradient-to-r
          from-blue-500
          via-indigo-500
          to-purple-500
        "
      />


      {/* ================= HEADER ================= */}

      <div className="flex items-start justify-between gap-3">

        {/* Student Profile */}
        <div className="flex min-w-0 items-center gap-3">

          {/* Avatar */}
          <div
            className="
              flex
              h-12
              w-12
              shrink-0
              items-center
              justify-center
              rounded-xl
              bg-gradient-to-br
              from-blue-500
              to-indigo-600
              text-lg
              font-bold
              text-white
              shadow-md
              shadow-blue-500/20

              transition-transform
              duration-300

              group-hover:scale-105
            "
          >
            {initial}
          </div>


          {/* Name */}
          <div className="min-w-0">

            <h2
              className="
                truncate
                text-lg
                font-bold
                text-gray-900

                dark:text-white
              "
            >
              {name}
            </h2>

            <p
              className="
                mt-0.5
                truncate
                text-xs
                text-gray-400
              "
            >
              ID: {id}
            </p>

          </div>

        </div>


        {/* Status */}
        <span
          className="
            shrink-0
            rounded-full
            bg-emerald-50
            px-2.5
            py-1
            text-[11px]
            font-semibold
            text-emerald-600

            dark:bg-emerald-500/10
            dark:text-emerald-400
          "
        >
          Active
        </span>

      </div>


      {/* ================= DETAILS ================= */}

      <div
        className="
          mt-5
          grid
          grid-cols-2
          gap-3
        "
      >

        {/* Course */}
        <div
          className="
            rounded-xl
            border
            border-gray-100
            bg-gray-50
            p-3

            dark:border-slate-700
            dark:bg-slate-800/70
          "
        >

          <div className="flex items-center gap-2">

            <GraduationCap
              size={16}
              className="text-blue-500"
            />

            <p
              className="
                text-[11px]
                font-medium
                uppercase
                tracking-wide
                text-gray-400
              "
            >
              Course
            </p>

          </div>

          <p
            className="
              mt-2
              truncate
              text-sm
              font-semibold
              capitalize
              text-gray-800

              dark:text-gray-100
            "
            title={course}
          >
            {course}
          </p>

        </div>


        {/* Age */}
        <div
          className="
            rounded-xl
            border
            border-gray-100
            bg-gray-50
            p-3

            dark:border-slate-700
            dark:bg-slate-800/70
          "
        >

          <div className="flex items-center gap-2">

            <Calendar
              size={15}
              className="text-purple-500"
            />

            <p
              className="
                text-[11px]
                font-medium
                uppercase
                tracking-wide
                text-gray-400
              "
            >
              Age
            </p>

          </div>

          <p
            className="
              mt-2
              text-sm
              font-semibold
              text-gray-800

              dark:text-gray-100
            "
          >
            {age} years
          </p>

        </div>

      </div>


      {/* ================= ACTIONS ================= */}

      <div
        className="
          mt-5
          grid
          grid-cols-3
          gap-2
          border-t
          border-gray-100
          pt-4

          dark:border-slate-700
        "
      >

        {/* View */}
        <Link
          to={`/student/${id}`}
          className="
            flex
            items-center
            justify-center
            gap-1.5
            rounded-xl
            border
            border-blue-200
            bg-blue-50
            px-2
            py-2.5
            text-xs
            font-semibold
            text-blue-600

            transition-all
            duration-200

            hover:bg-blue-600
            hover:text-white

            dark:border-blue-500/20
            dark:bg-blue-500/10
            dark:text-blue-400
            dark:hover:bg-blue-600
            dark:hover:text-white

            sm:text-sm
          "
        >
          <Eye size={16} />
          <span>View</span>
        </Link>


<Link
  to={`/addstudent?edit=${id}`}
  className="
    rounded-xl
    border
    border-yellow-500/30
    bg-yellow-500/10
    px-2
    py-2.5
    text-center
    text-xs
    font-semibold
    text-yellow-500
    transition

    hover:bg-yellow-500
    hover:text-white

    sm:text-sm
  "
>
  Edit
</Link>


        {/* Delete */}
        <button
          type="button"
          onClick={() => onDelete(id)}
          className="
            flex
            items-center
            justify-center
            gap-1.5
            rounded-xl
            border
            border-red-200
            bg-red-50
            px-2
            py-2.5
            text-xs
            font-semibold
            text-red-600

            transition-all
            duration-200

            hover:bg-red-600
            hover:text-white

            dark:border-red-500/20
            dark:bg-red-500/10
            dark:text-red-400
            dark:hover:bg-red-600
            dark:hover:text-white

            sm:text-sm
          "
        >
          <Trash2 size={16} />
          <span>Delete</span>
        </button>

      </div>

    </div>
  );
};

export default StudentCard;