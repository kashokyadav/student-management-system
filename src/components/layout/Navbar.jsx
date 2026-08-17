import React from 'react'

const Navbar = () => {
  return (
    <div className='bg-blue-500 text-black flex justify-between px-5 py-6'>
        <h2 className='font-bold text-3xl'>Student Managment System</h2>
        <div className='flex gap-5'>
            <button className='bg-gray-300 font-medium   rounded-3xl p-2 px-4'>
                login
            </button>
            <button className='bg-gray-300 font-medium  rounded-3xl p-2 px-4'>
                Register
            </button>
        </div>
    
    </div>
  )
}

export default Navbar
