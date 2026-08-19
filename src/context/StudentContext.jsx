import React, { createContext, useState } from "react";
import defaultStudents from "../data/students";

const StudentContext = createContext();

export const StudentProvider = ({ children }) => {

  const [students, setStudents] = useState(defaultStudents);

  return (
    <StudentContext.Provider
      value={{
        students,
        setStudents,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};

export default StudentContext;