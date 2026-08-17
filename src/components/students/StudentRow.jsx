import React from "react";
import { Link } from "react-router-dom";

const StudentRow = ({
  student,
  onDelete,
  onEdit,
}) => {
  return (
    <tr className="border-b hover:bg-gray-100 text-black">

      <td className="p-3">
        {student.name}
      </td>

      <td className="p-3">
        {student.course}
      </td>

      <td className="p-3">
        {student.age}
      </td>

      <td className="p-3">

        <div className="flex justify-center gap-2">

          <Link
            to={`/student/${student.id}`}
            className="bg-blue-600 text-white px-3 py-1 rounded"
          >
            View
          </Link>

          <button
            onClick={() => onEdit(student)}
            className="bg-yellow-500 text-white px-3 py-1 rounded"
          >
            Edit
          </button>

          <button
            onClick={() => onDelete(student.id)}
            className="bg-red-600 text-white px-3 py-1 rounded"
          >
            Delete
          </button>

        </div>

      </td>

    </tr>
  );
};

export default StudentRow;