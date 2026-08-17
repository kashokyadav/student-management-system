import React from "react";
import { Link } from "react-router-dom";

const StudentCard = ({
  id,
  name,
  course,
  age,
  student,
  onDelete,
  onEdit,
}) => {
  return (
    <div className="w-full rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100 transition duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Header */}
      <div className="flex items-start justify-between gap-3">

        <div className="min-w-0">
          <h2 className="truncate text-xl font-bold text-gray-900">
            {name}
          </h2>

          <p className="mt-1 text-sm text-gray-400">
            Student ID: {id}
          </p>
        </div>

        <div className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
          Student
        </div>

      </div>

      {/* Details */}
      <div className="mt-5 space-y-3">

        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
            Course
          </p>

          <p className="mt-1 font-semibold capitalize text-gray-800">
            {course}
          </p>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
            Age
          </p>

          <p className="mt-1 font-semibold text-gray-800">
            {age}
          </p>
        </div>

      </div>

      {/* Actions */}
      <div className="mt-6 grid grid-cols-3 gap-2">

        <Link
          to={`/student/${id}`}
          className="rounded-lg bg-blue-600 px-2 py-2.5 text-center text-xs font-semibold text-white transition hover:bg-blue-700 sm:text-sm"
        >
          View
        </Link>

        <button
          type="button"
          onClick={() => onEdit(student)}
          className="rounded-lg bg-yellow-500 px-2 py-2.5 text-xs font-semibold text-white transition hover:bg-yellow-600 sm:text-sm"
        >
          Edit
        </button>

        <button
          type="button"
          onClick={() => onDelete(id)}
          className="rounded-lg bg-red-600 px-2 py-2.5 text-xs font-semibold text-white transition hover:bg-red-700 sm:text-sm"
        >
          Delete
        </button>

      </div>

    </div>
  );
};

export default StudentCard;