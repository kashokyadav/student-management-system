import React from "react";

import DashboardHeader from "../components/dashboard/DashboardHeader";
import DashboardStats from "../components/dashboard/DashboardStats";
import DashboardCharts from "../components/dashboard/DashboardCharts";

const Dashboard = () => {
  return (
    <div className="mx-auto w-full max-w-7xl">

      <DashboardHeader />

      <DashboardStats />

      <DashboardCharts />

    </div>
  );
};

export default Dashboard;