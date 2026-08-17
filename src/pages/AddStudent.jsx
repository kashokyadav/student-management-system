import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import StudentContext from "../context/StudentContext";
import StudentForm from "../components/students/StudentForm";

const AddStudent = () => {
  const { students, setStudents } = useContext(StudentContext);

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [age, setAge] = useState("");

  const handleAddStudent = (event) => {
    event.preventDefault();

    if (!name.trim() || !course.trim() || !age) {
      alert("Please fill all fields");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: name.trim(),
      course: course.trim().toLowerCase(),
      age: Number(age),
    };

    setStudents([...students, newStudent]);

    // Clear form
    setName("");
    setCourse("");
    setAge("");

    // Go back to students page
    navigate("/students");
  };

  return (
    <div className="mx-auto w-full max-w-4xl">

      {/* Page Header */}
      <div className="mb-6">
        <p className="text-sm font-semibold text-blue-600">
          Student Management
        </p>

        <h1 className="mt-1 text-2xl font-bold text-gray-900 sm:text-3xl">
          Add Student
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Add a new student to your management system.
        </p>
      </div>

      {/* Form */}
      <StudentForm
        name={name}
        setName={setName}
        course={course}
        setCourse={setCourse}
        age={age}
        setAge={setAge}
        editingStudent={null}
        handleAddStudent={handleAddStudent}
      />

    </div>
  );
};

export default AddStudent;