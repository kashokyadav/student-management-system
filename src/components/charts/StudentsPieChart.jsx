import React from "react";
import { useContext } from "react";
import StudentContext from "../../context/StudentContext";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";




const StudentsPieChart = () => {

  const { students } = useContext(StudentContext);
  const courseCounts = students.reduce((acc, student) => {
    const course = student.course.trim().toLowerCase();

    acc[course] = (acc[course] || 0) + 1;

    return acc;
  }, {});

  const chartData = Object.entries(courseCounts).map(
    ([course, count]) => ({
      course,
      students: count,
    })
  );

  const COLORS = [
    "#3B82F6",
    "#10B981",
    "#F59E0B",
    "#EF4444",
    "#8B5CF6",
    "#06B6D4",
  ];


  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">

      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Course Distribution
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Number of students enrolled in each course
        </p>
      </div>

      {/* Chart */}
      <div className="w-full h-[350px]">

        <ResponsiveContainer width="100%" height="100%">

          <PieChart>

            <Pie
              data={chartData}
              dataKey="students"
              nameKey="course"
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={110}
              paddingAngle={4}
              label
            >

              {chartData.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}

            </Pie>

            <Tooltip />

            <Legend
              verticalAlign="bottom"
              align="center"
              iconType="circle"
            />

          </PieChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}


export default StudentsPieChart
