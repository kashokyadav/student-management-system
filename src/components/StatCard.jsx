import React from 'react'
const StatCard = ({
  icon,
  title,
  value,
  subtitle,
}) => {
  return (
    <div
      className="
        bg-white
        rounded-xl
        shadow-md
        hover:shadow-xl
        transition
        duration-300
        p-6
      "
    >

      {/* Top */}

      <div className="flex justify-between items-center fon">

        <div className="text-blue-600">

          {icon}

        </div>

        <span className="text-green-500 text-sm font-medium">

          Active

        </span>

      </div>

      {/* Middle */}

      <h3 className="mt-5 text-gray-700 font-medium  text-sm">

        {title}

      </h3>

      <p className="text-4xl font-bold mt-2">

        {value}

      </p>

      {/* Bottom */}

      <p className="text-gray-700 text-sm font-medium mt-3">

        {subtitle}

      </p>

    </div>
  );
};

export default StatCard;