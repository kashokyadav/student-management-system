import React from "react";
import { useState, useContext } from "react";
import StudentContext from "../context/StudentContext";
import StudentForm from "../components/students/StudentForm";
import StudentFilters from '../components/students/StudentFilters';
import StudentList from '../components/students/StudentList';
import StudentRow from "../components/students/StudentRow";
import StudentTable from "../components/students/StudentTable";

const Students = () => {



  const { students, setStudents } = useContext(StudentContext);

  // searching 
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("All");
  // sorting 
  const [sortOption, setSortOption] = useState("default");
 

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


// functions
  function handleDeleteStudent(id) {

    const updatedStudents = students.filter((student) => {
      return student.id !== id;
    });

    setStudents(updatedStudents);
  }


  function handleEditStudent(student) {

    setEditingStudent(student);

    setName(student.name);
    setCourse(student.course);
    setAge(student.age);
  }



//  filter 

  const search = searchTerm.toLowerCase().trim();
  //  searh filtering 
  const filteredStudents = students.filter((student) => {

      const matchesSearch =
          student.name.toLowerCase().includes(search) ||
          student.course.toLowerCase().includes(search) ||
          student.age.toString().includes(search);

      const matchesCourse =
          selectedCourse === "All" ||
          student.course.toLowerCase() === selectedCourse.toLowerCase();
      return matchesSearch && matchesCourse;

  });


  // sorting
  const sortedStudents = [...filteredStudents];

  if (sortOption === "nameAsc") {
      sortedStudents.sort((a, b) =>
          a.name.localeCompare(b.name)
      );
  }

  if (sortOption === "nameDesc") {
      sortedStudents.sort((a, b) =>
          b.name.localeCompare(a.name)
      );
  }

  if (sortOption === "ageAsc") {
      sortedStudents.sort((a, b) =>
          a.age - b.age
      );
  }

  if (sortOption === "ageDesc") {
      sortedStudents.sort((a, b) =>
          b.age - a.age
      );
  }




  return (
    <div>

 
  
      {/* Student filters file card */}
      <StudentFilters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedCourse={selectedCourse}
        setSelectedCourse={setSelectedCourse}
        sortOption={sortOption}
        setSortOption={setSortOption}
      />



      {/* student list  */}
      <StudentTable
          sortedStudents={sortedStudents}
          onDelete={handleDeleteStudent}
          onEdit={handleEditStudent}
      />
    </div>
  )
}

export default Students
