import React, { useContext } from "react";
import StatCard from "../StatCard";
import StudentContext from "../../context/StudentContext";

const DashboardStats = () => {

  const { students } = useContext(StudentContext);

  // -------------------------
  // Total Students
  // -------------------------

  const totalStudents = students.length;


  // -------------------------
  // Total Courses
  // -------------------------

  const totalCourses = new Set(
    students.map((student) =>
      student.course.trim().toLowerCase()
    )
  ).size;


  // -------------------------
  // Average Age
  // -------------------------

  const totalAge = students.reduce(
    (sum, student) => sum + student.age,
    0
  );

  const averageAge =
    totalStudents > 0
      ? (totalAge / totalStudents).toFixed(1)
      : "N/A";


  // -------------------------
  // Youngest Student
  // -------------------------

  const youngestStudent =
    students.length > 0
      ? students.reduce((youngest, student) =>
          student.age < youngest.age
            ? student
            : youngest
        )
      : null;


  // -------------------------
  // Oldest Student
  // -------------------------

  const oldestStudent =
    students.length > 0
      ? students.reduce((oldest, student) =>
          student.age > oldest.age
            ? student
            : oldest
        )
      : null;


  // -------------------------
  // Recently Added Student
  // -------------------------

  const newestStudent =
    students.length > 0
      ? students.reduce((newest, student) =>
          student.id > newest.id
            ? student
            : newest
        )
      : null;


  return (
    <div>

      <div
        className="
          mt-6
          grid
          grid-cols-1
          gap-4
          sm:grid-cols-2
          xl:grid-cols-4
        "
      >

        {/* Total Students */}

        <StatCard
          icon="👨‍🎓"
          title="Students"
          value={totalStudents}
          subtitle="Currently Enrolled"
        />


        {/* Total Courses */}

        <StatCard
          icon="📚"
          title="Courses"
          value={totalCourses}
          subtitle="Available Courses"
        />


        {/* Average Age */}

        <StatCard
          icon="🎂"
          title="Average Age"
          value={averageAge}
          subtitle="Years"
        />


        {/* Youngest Student */}

        <StatCard
          icon="⭐"
          title="Youngest"
          value={
            youngestStudent
              ? youngestStudent.age
              : "N/A"
          }
          subtitle={
            youngestStudent
              ? youngestStudent.name
              : "No students"
          }
        />


        {/* Oldest Student */}

        <StatCard
          icon="👴"
          title="Oldest Student"
          value={
            oldestStudent
              ? oldestStudent.age
              : "N/A"
          }
          subtitle={
            oldestStudent
              ? oldestStudent.name
              : "No students"
          }
        />


        {/* Recently Added */}

        <StatCard
          icon="⭐"
          title="Recently Added"
          value={
            newestStudent
              ? newestStudent.name
              : "N/A"
          }
          subtitle={
            newestStudent
              ? "Recently enrolled"
              : "No students"
          }
        />

      </div>

    </div>
  );
};

export default DashboardStats;