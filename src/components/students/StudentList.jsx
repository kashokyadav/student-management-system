import React from 'react'
import StudentCard from '../StudentCard'

const StudentList = ({
        sortedStudents,
        onDelete,
        onEdit
    }) => {


    console.log("StudentList Props");
    console.log(onDelete);
    console.log(onEdit);
        

    
  return (
    <div>

      <div className="grid grid-cols-3 gap-6">

        {sortedStudents.length>0? (

          sortedStudents.map((student) => (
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
          ))

        ) : (

          <h2 className="text-xl font-semibold text-white">
            No students found.
          </h2>
        )}

      </div>

    </div>
  )
}

export default StudentList
