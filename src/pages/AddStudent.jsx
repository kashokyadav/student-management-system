import { useState, useContext } from "react";
import StudentContext from "../context/StudentContext";
import StudentForm from "../components/students/StudentForm";


const AddStudent = () => {


  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [age, setAge] = useState("");
  const [editingStudent, setEditingStudent] = useState(null);
  const { students, setStudents } = useContext(StudentContext);



// // functions

  function handleAddStudent(event) {
    event.preventDefault();

    if (!name || !course || !age) {
      alert("Please fill all fields");
      return;
    }

    if (editingStudent) {
      // Update existing student

      const updatedStudents = students.map((student) => {
        if (student.id === editingStudent.id) {
          return {
            ...student,
            name: name.trim(),
            course: course.trim().toLowerCase(),
            age: Number(age),
          };
        }

        return student;
      });

      setStudents(updatedStudents);

      setEditingStudent(null);
    } else {
      // Add new student

      const newStudent = {
        id: Date.now(),
        name: name.trim(),
        course: course.trim(),
        age: Number(age),
      };
      console.log("New Student:", newStudent);

      const updatedStudents = [...students, newStudent];
      console.log("Updated Students:", updatedStudents);

      setStudents(updatedStudents);
    }

    setName("");
    setCourse("");
    setAge("");
  }



  return (
    <div>
    {/* Student Form */}
      <StudentForm
        name={name}
        setName={setName}
        course={course}
        setCourse={setCourse}
        age={age}
        setAge={setAge}
        editingStudent={editingStudent}
        handleAddStudent={handleAddStudent}
      />

    </div>
  )
}

export default AddStudent
