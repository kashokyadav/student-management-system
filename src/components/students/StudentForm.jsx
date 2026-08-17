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

        <Input
            placeholder="Enter Student Name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
        />


        <Input
            placeholder="Enter Course"
            value={course}
            onChange={(e)=>setCourse(e.target.value)}
        />


        <Input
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
