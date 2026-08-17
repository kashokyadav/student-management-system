import React from "react";
import StudentCard from "../StudentCard";

const StudentList = ({
  sortedStudents,
  onDelete,
  onEdit,
}) => {
  return (
    <div className="mt-6">

      {sortedStudents.length > 0 ? (

        <div className="
          grid
          grid-cols-1
          gap-5
          sm:grid-cols-2
          xl:grid-cols-3
        ">

          {sortedStudents.map((student) => (
            <StudentCard
              key={student.id}
              id={student.id}
              name={student.name}
              course={student.course}
              age={student.age}
              student={student}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))}

        </div>

      ) : (

        <div className="rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-gray-100 sm:p-10">

          <h2 className="text-lg font-semibold text-gray-800">
            No students found
          </h2>

          <p className="mt-2 text-sm text-gray-400">
            Try changing your search or filter.
          </p>

        </div>

      )}

    </div>
  );
};

export default StudentList;