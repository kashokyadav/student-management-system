import React from 'react'
import Button from '../common/Button'
import Input from '../common/Input'

const StudentForm = ({
    name,
    setName,
    course,
    setCourse,
    age,
    setAge,
    editingStudent,
    handleAddStudent,
 }) => {
  return (
    <div>


      <form action="" onSubmit={handleAddStudent} className='bg-gray-100 flex flex-col gap-3 w-fit p-5 rounded-3xl  my-5'>

        <Input className="
              w-full
              rounded-xl
              border
              border-gray-300
              bg-white
              px-4
              py-3
              text-gray-900

              placeholder:text-gray-400

              focus:border-blue-500
              focus:outline-none
              focus:ring-2
              focus:ring-blue-500/20

              dark:border-slate-600
              dark:bg-slate-800
              dark:text-white
              dark:placeholder:text-gray-500

              transition-colors
              duration-300
            "
            placeholder="Enter Student Name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
        />


        <Input className="
              w-full
              rounded-xl
              border
              border-gray-300
              bg-white
              px-4
              py-3
              text-gray-900

              placeholder:text-gray-400

              focus:border-blue-500
              focus:outline-none
              focus:ring-2
              focus:ring-blue-500/20

              dark:border-slate-600
              dark:bg-slate-800
              dark:text-white
              dark:placeholder:text-gray-500

              transition-colors
              duration-300
            "
            placeholder="Enter Course"
            value={course}
            onChange={(e)=>setCourse(e.target.value)}
        />


        <Input className="     
              w-full
              rounded-xl
              border
              border-gray-300
              bg-white
              px-4
              py-3
              text-gray-900

              focus:border-blue-500
              focus:outline-none
              focus:ring-2
              focus:ring-blue-500/20

              dark:border-slate-600
              dark:bg-slate-800
              dark:text-white

              transition-colors
              duration-300
            "
            type="number"
            placeholder="Enter Age"
            value={age}
            onChange={(e)=>setAge(Number(e.target.value))}
        />
        
    
        <Button type="submit">
          {editingStudent ? "Update Student" : "Add Student"}
        </Button>
      </form>

    </div>
  )
}

export default StudentForm
