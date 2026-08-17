import React from 'react'
import { Link } from "react-router-dom";
import Button from './common/Button';

const StudentCard = (props) => {

  console.log(props);

  return (
    <div className="bg-white text-black rounded-xl shadow-md p-6 hover:shadow-xl transition">
      <h2 className="text-2xl font-bold">
        {props.name}
      </h2>

      <p className="mt-2">
        Course: {props.course}
      </p>

      <p>
        Age: {props.age}
      </p>



      <div className='flex justify-between'> 


        <Button className="mt-4">
          <Link to={`/student/${props.id}`}>
            View
          </Link>
        </Button>


      <Button
        variant="warning"
        className="mt-4"
        onClick={() => props.onEdit(props.student)}
      >
        Edit
      </Button>

      <Button
        // variant="danger"
        className="mt-4 rounded-lg bg-red-400 px-2 py-2 text-xs font-semibold text-white transition hover:bg-red-700 sm:text-sm"
        onClick={() => props.onDelete(props.id)}
      >
        Delete
      </Button>
      
      </div>

    </div>
  );
};

export default StudentCard;