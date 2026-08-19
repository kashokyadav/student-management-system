import React, {
  useContext,
  useState,
  useEffect
} from "react";

import {
  useNavigate,
  useSearchParams
} from "react-router-dom";

import {
  UserPlus,
  ArrowLeft,
  Pencil
} from "lucide-react";

import StudentContext from "../context/StudentContext";
import StudentForm from "../components/students/StudentForm";

import backgroundImage from "../assets/student-bg.jpg";


const AddStudent = () => {

  const { students, setStudents } = useContext(StudentContext);

  const navigate = useNavigate();

  const [searchParams] = useSearchParams();

  // Get ?edit=ID from URL
  const editId = searchParams.get("edit");


  // Form states
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [age, setAge] = useState("");


  // Find student to edit
  const editingStudent = students.find(
    (student) => student.id.toString() === editId
  );


  // Fill form when editing
  useEffect(() => {

    if (editingStudent) {

      setName(editingStudent.name);
      setCourse(editingStudent.course);
      setAge(editingStudent.age);

    }

  }, [editingStudent]);


  // =========================
  // ADD / UPDATE STUDENT
  // =========================

  function handleAddStudent(event) {

    event.preventDefault();


    // Validation
    if (!name.trim() || !course.trim() || !age) {

      alert("Please fill all fields");

      return;

    }


    // =========================
    // EDIT EXISTING STUDENT
    // =========================

    if (editingStudent) {

      const updatedStudents = students.map((student) => {

        if (student.id === editingStudent.id) {

          return {
            ...student,

            name: name.trim(),

            course: course.trim(),

            age: Number(age),
          };

        }

        return student;

      });


      setStudents(updatedStudents);


      // Go back to students
      navigate("/students");

      return;
    }


    // =========================
    // ADD NEW STUDENT
    // =========================

    const newStudent = {

      id: Date.now(),

      name: name.trim(),

      course: course.trim(),

      age: Number(age),

    };


    setStudents([
      ...students,
      newStudent
    ]);


    // Go back to students
    navigate("/students");

  }


  return (

    <div
      className="
        relative
        min-h-[calc(100vh-120px)]
        overflow-hidden
        rounded-2xl
        bg-cover
        bg-center
      "
      style={{
        backgroundImage: `url(${backgroundImage})`,
      }}
    >

      {/* Background Overlay */}

      <div
        className="
          absolute
          inset-0
          bg-black/55
          dark:bg-black/70
        "
      />


      {/* Content */}

      <div
        className="
          relative
          z-10
          flex
          min-h-[calc(100vh-120px)]
          items-center
          justify-center
          p-4
          sm:p-6
          lg:p-10
        "
      >

        <div className="w-full max-w-2xl">


          {/* Back Button */}

          <button
            type="button"
            onClick={() => navigate("/students")}
            className="
              mb-5
              flex
              items-center
              gap-2
              rounded-lg
              px-3
              py-2
              text-sm
              font-medium
              text-white
              transition
              hover:bg-white/10
            "
          >

            <ArrowLeft size={18} />

            Back to Students

          </button>


          {/* Form Card */}

          <div
            className="
              overflow-hidden
              rounded-2xl
              border
              border-white/20
              bg-white/95
              shadow-2xl
              backdrop-blur-md

              dark:border-slate-700
              dark:bg-slate-900/95
            "
          >


            {/* Header */}

            <div
              className="
                border-b
                border-gray-200
                p-5
                dark:border-slate-700
                sm:p-7
              "
            >

              <div className="flex items-center gap-4">


                {/* Icon */}

                <div
                  className="
                    flex
                    h-12
                    w-12
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    bg-blue-600
                    text-white
                    shadow-lg
                  "
                >

                  {editingStudent
                    ? <Pencil size={23} />
                    : <UserPlus size={23} />
                  }

                </div>


                {/* Title */}

                <div>

                  <h1
                    className="
                      text-xl
                      font-bold
                      text-gray-900
                      dark:text-white
                      sm:text-2xl
                    "
                  >

                    {editingStudent
                      ? "Edit Student"
                      : "Add New Student"
                    }

                  </h1>


                  <p
                    className="
                      mt-1
                      text-sm
                      text-gray-500
                      dark:text-gray-400
                    "
                  >

                    {editingStudent
                      ? "Update the student's information."
                      : "Add student information to your management system."
                    }

                  </p>

                </div>

              </div>

            </div>


            {/* Form */}

            <div className="p-5 sm:p-7">

              <StudentForm

                name={name}
                setName={setName}

                course={course}
                setCourse={setCourse}

                age={age}
                setAge={setAge}

                editingStudent={editingStudent}

                handleAddStudent={handleAddStudent}

              />

            </div>

          </div>

        </div>

      </div>

    </div>

  );

};


export default AddStudent;