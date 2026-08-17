import React from 'react'
import StudentsBarChart from "../charts/StudentsBarChart";
import StudentsPieChart from "../charts/StudentsPieChart";

const DashboardCharts = () => {
  return (
    <div className="mt-8 bg-white rounded-xl shadow-md p-6">

      <h2 className="text-2xl font-semibold mb-6">
        Student Analytics
      </h2>

      <StudentsBarChart />
      <StudentsPieChart />

    </div>
  );
};

export default DashboardCharts;