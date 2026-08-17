import React from "react";

import StudentsBarChart from "../charts/StudentsBarChart";
import StudentsPieChart from "../charts/StudentsPieChart";

const DashboardCharts = () => {
  return (
    <section className="mt-6">

      <div className="mb-5">

        <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
          Student Analytics
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Visual overview of student data.
        </p>

      </div>

      <div className="
        grid
        grid-cols-1
        gap-6
        xl:grid-cols-2
      ">

        <StudentsBarChart />

        <StudentsPieChart />

      </div>

    </section>
  );
};

export default DashboardCharts;