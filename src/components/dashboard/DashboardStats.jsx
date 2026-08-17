import React from 'react'
import StatCard from '../StatCard';
import { useContext } from "react";
import StudentContext from "../../context/StudentContext";


const DashboardStats = () => {


  const { students } = useContext(StudentContext);  

  
  //  total ( students  &  courses)
  const totalStudents = students.length;
  const totalCourses = new Set(
    students.map(student => student.course.trim().toLowerCase())
  ).size;
  

  console.log("Total Students:", totalStudents);
  console.log("Total Courses:", totalCourses);


// Average Age 
  const totalAge = students.reduce((sum, student) => {
    return sum + student.age;
  }, 0);

  const averageAge =
    totalStudents > 0
      ? (totalAge / totalStudents).toFixed(1)
      : 0;


// Youngest Students 
  const youngestStudent =
      students.length > 0
          ? students.reduce((youngest, student) =>
              student.age < youngest.age
                  ? student
                  : youngest
          )
          : null;


// Oldest Student 
  const oldestStudent =
      students.length > 0
          ? students.reduce((oldest, student) =>
              student.age > oldest.age
                  ? student
                  : oldest
          )
          : null;


    // recently Added Student
    const newestStudent =
    students.length > 0
        ? students.reduce((newest, student) =>
            student.id > newest.id ? student : newest
        )
        : null;



  return (
    <div>
      
      {/* Statistical card  */}
      <div className="
        mt-6
        grid
        grid-cols-1
        gap-4
        sm:grid-cols-2
        xl:grid-cols-4
      ">
        <StatCard
            icon="👨‍🎓"
            title="Students"
            value={students.length}
            subtitle="Currently Enrolled"
        />
        <StatCard
            icon="📚"
            title="Courses"
            value={totalCourses}
            subtitle="Available Courses"
        />
        <StatCard
            icon="🎂"
            title="Average Age"
            value={averageAge}
            subtitle="Years"
        />
        <StatCard
            icon="⭐"
            title="Youngest"
            value={youngestStudent.age}
            subtitle={youngestStudent.name}
        />
        <StatCard
            icon="👴"
            title="Oldest Student"
            value={oldestStudent.age}
            subtitle={oldestStudent.name}
        />


        {/* <StatCard
            title="Oldest Student"
            value={
                oldestStudent
                    ? `${oldestStudent.name} (${oldestStudent.age})`
                    : "N/A"
            }
            icon="👴"
        /> */}

        <StatCard
          title="Recently Added"
          value={newestStudent ? newestStudent.name : "N/A"}
          icon="⭐"
        />

      </div>


    </div>
  )
}

export default DashboardStats
