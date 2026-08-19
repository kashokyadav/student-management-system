import React from 'react'
import { Routes, Route } from "react-router-dom";

import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Sidebar from './components/layout/Sidebar';
import Dashboard from "./pages/Dashboard";
import Students from './pages/Students';
import StudentDetails from "./pages/StudentDetails";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import AddStudent from './pages/AddStudent';
 
const App = () => {
  return (
        <div
          className="
            min-h-screen
            flex
            flex-col
            bg-gray-50
            text-gray-900
            transition-colors
            duration-300

            dark:bg-slate-950
            dark:text-white
          "
        >
      <Navbar/>
      <div className='flex flex-1'>
        <Sidebar/>
     
          <main
            className="
              min-w-0
              flex-1
              bg-gray-50
              p-4
              sm:p-6
              lg:p-8

              dark:bg-slate-950
            "
          >

          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/students" element={<Students/>} />
            <Route path="/student/:id" element={<StudentDetails />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/addstudent" element={<AddStudent />} />
            <Route path="*" element={<NotFound />} />
          </Routes>

        </main>

      </div>
      <Footer/>
      

      
    </div>
  )
}

export default App
