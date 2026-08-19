import React, { useContext } from "react";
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

  // Count students by course
  const courseCounts = students.reduce((acc, student) => {
    const course = student.course.trim().toLowerCase();

    acc[course] = (acc[course] || 0) + 1;

    return acc;
  }, {});

  // Convert data for Recharts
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
      <div className="mb-4 sm:mb-6">

        <h2
          className="
            text-xl
            font-bold
            text-gray-900

            sm:text-2xl

            dark:text-white
          "
        >
          Course Distribution
        </h2>

        <p
          className="
            mt-1
            text-sm
            text-gray-500

            dark:text-gray-400
          "
        >
          Number of students enrolled in each course
        </p>

      </div>

      {/* Chart */}
      <div className="h-[300px] w-full sm:h-[350px]">

        <ResponsiveContainer width="100%" height="100%">

          <PieChart>

            <Pie
              data={chartData}
              dataKey="students"
              nameKey="course"
              cx="50%"
              cy="45%"
              innerRadius={55}
              outerRadius={95}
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
              wrapperStyle={{
                fontSize: "13px",
                paddingTop: "10px",
              }}
            />

          </PieChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
};

export default StudentsPieChart;