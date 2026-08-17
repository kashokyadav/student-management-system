import React from 'react'
// import { useState, useContext } from "react";
// import StudentContext from '../context/StudentContext';
// import StudentCard from '../components/StudentCard';

// import StatCard from "../components/StatCard.jsx";
import DashboardHeader from '../components/dashboard/DashboardHeader.jsx';
import DashboardStats from '../components/dashboard/DashboardStats.jsx';
import DashboardCharts from "../components/dashboard/DashboardCharts";

// import StudentList from '../components/students/StudentList.jsx';
// import StudentFilters from '../components/students/StudentFilters.jsx';
// import StudentForm from '../components/students/StudentForm.jsx';


const Dashboard = () => {
  
  return (
    <div className="p-8 ">


      {/* dashboardstats */}
        <DashboardHeader
          title="Dashboard"
          subtitle="Manage your students efficiently."
      />
      <DashboardStats/>

      <DashboardCharts/>

    </div>
  );
}

export default Dashboard
