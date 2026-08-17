import React from "react";
import { useContext } from "react";
import StudentContext from "../../context/StudentContext";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const StudentsBarChart = () => {

    const { students } = useContext(StudentContext);

    const courseCounts = students.reduce((acc, student) => {

        const course = student.course.trim().toLowerCase();

        if (acc[course]) {
            acc[course]++;
        } else {
            acc[course] = 1;
        }

        return acc;

    }, {});

    const chartData = Object.entries(courseCounts).map(
        ([course, students]) => ({
            course,
            students,
        })
    );
    return (
    <div className="bg-white rounded-xl shadow-md p-6 w-full h-96">

        <h3 className="text-xl font-semibold mb-6">
        Students Per Course
        </h3>

        <ResponsiveContainer width="100%" height="100%">

        <BarChart data={chartData}>

            <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            />

            <XAxis
            dataKey="course"
            tick={{ fontSize: 13 }}
            />

            <YAxis
            allowDecimals={false}
            />

            <Tooltip
            cursor={{ fill: "#f3f4f6" }}
            />

            <Bar
            dataKey="students"
            fill="#3B82F6"
            radius={[8, 8, 0, 0]}
            />

        </BarChart>

        </ResponsiveContainer>

    </div>
    );

}

export default StudentsBarChart;