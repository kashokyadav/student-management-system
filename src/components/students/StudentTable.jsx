import React from "react";
import StudentRow from "./StudentRow";

const StudentTable = ({
  sortedStudents,
  onDelete,
  onEdit,
}) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border border-gray-300 bg-white rounded-lg overflow-hidden">

        <thead className="bg-gray-200 text-black">
          <tr>
            <th className="p-3 text-left">Name</th>
            <th className="p-3 text-left">Course</th>
            <th className="p-3 text-left">Age</th>
            <th className="p-3 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>

          {sortedStudents.length > 0 ? (

            sortedStudents.map((student) => (

              <StudentRow
                key={student.id}
                student={student}
                onDelete={onDelete}
                onEdit={onEdit}
              />

            ))

          ) : (

            <tr>
              <td
                colSpan="4"
                className="text-center p-6"
              >
                No students found.
              </td>
            </tr>

          )}

        </tbody>

      </table>
    </div>
  );
};

export default StudentTable;