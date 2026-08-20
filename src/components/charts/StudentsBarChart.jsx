import React, { useContext } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import StudentContext from "../../context/StudentContext";

const StudentsBarChart = () => {
  const { students } = useContext(StudentContext);

  // Count students for each course
  const courseCounts = students.reduce((acc, student) => {
    const course = student.course.trim();

    acc[course] = (acc[course] || 0) + 1;

    return acc;
  }, {});

  // Convert object into chart data
  const chartData = Object.entries(courseCounts).map(
    ([course, students]) => ({
      course,
      students,
    })
  );

//  if in case if no students in students list 
  if (students.length === 0) {
    return (
      <div className="w-full rounded-2xl bg-white p-6 shadow-md dark:bg-slate-900">
        <h2 className="mb-4 text-xl font-semibold text-gray-900 dark:text-white">
          Students by Course
        </h2>

        <div className="flex h-72 items-center justify-center">
          <div className="text-center">
            <div className="mb-3 text-4xl">📊</div>

            <h3 className="font-semibold text-gray-700 dark:text-gray-200">
              No student data
            </h3>

            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Add students to view course statistics.
            </p>
          </div>
        </div>
      </div>
    );
  }


  return (
    <div
      className="
        w-full
        rounded-2xl
        border
        border-gray-200
        bg-white
        p-4
        shadow-sm

        sm:p-6

        dark:border-slate-700
        dark:bg-slate-900

        transition-colors
        duration-300
      "
    >

      {/* Header */}
      <div className="mb-5">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          Students by Course
        </h2>

        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Number of students enrolled in each course.
        </p>
      </div>

      {/* Chart */}
      <div className="h-72 w-full sm:h-80">

        <ResponsiveContainer width="100%" height="100%">

          <BarChart
            data={chartData}
            margin={{
              top: 10,
              right: 10,
              left: 0,
              bottom: 10,
            }}
          >

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="course"
              tick={{ fontSize: 12 }}
              tickLine={false}
              axisLine={false}
            />

            <YAxis
              allowDecimals={false}
              tickLine={false}
              axisLine={false}
            />

            <Tooltip />

            <Legend />

            <Bar
              dataKey="students"
              name="Students"
              radius={[8, 8, 0, 0]}
              barSize={45}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
};

export default StudentsBarChart;