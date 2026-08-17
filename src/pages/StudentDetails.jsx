import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import StudentContext from "../context/StudentContext";

const StudentDetails = () => {




    const navigate = useNavigate();
    function handleBack() {
        navigate(-1);
    }   

    const {id} = useParams()
    const { students } = useContext(StudentContext);
    const student = students.find(
        (student) => student.id === Number(id)
    );

    if (!student) {
        return (
            <div className="p-6">
                <h1 className="text-3xl font-bold text-red-600">
                    Student Not Found
                </h1>

                <button
                    onClick={() => navigate(-1)}
                    className="bg-blue-600 text-white px-4 py-2 rounded mt-5"
                >
                    Go Back
                </button>
            </div>
        );
    }

    


    

  return (
    <div>

        <p><strong>ID:</strong> {student.id}</p>
        <p><strong>Name:</strong> {student.name}</p>
        <p><strong>Course:</strong> {student.course}</p>
        <p><strong>Age:</strong> {student.age}</p>
        <button onClick={handleBack}
            className='bg-green-500 text-black px-3 py-1  mt-3 font-bold rounded-2xl'
        >
            Back 
        </button>
    </div>
  )
}

export default StudentDetails
