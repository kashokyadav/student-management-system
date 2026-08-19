import React from "react";

const StatCard = ({
  icon,
  title,
  value,
  subtitle,
}) => {
  return (
    <div
      className="
        group
        relative
        overflow-hidden
        rounded-2xl
        border
        border-gray-200
        bg-white
        p-5
        shadow-sm

        transition-all
        duration-300

        hover:-translate-y-1
        hover:shadow-lg

        dark:border-slate-700
        dark:bg-slate-900
        dark:shadow-black/20
        dark:hover:border-slate-600
        dark:hover:shadow-black/30

        sm:p-6
      "
    >

      {/* Decorative background */}

      <div
        className="
          pointer-events-none
          absolute
          -right-8
          -top-8
          h-24
          w-24
          rounded-full
          bg-blue-500/5
          transition-transform
          duration-500
          group-hover:scale-150

          dark:bg-blue-400/5
        "
      />


      {/* ================= TOP ================= */}

      <div className="relative flex items-center justify-between">

        {/* Icon */}

        <div
          className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-xl
            bg-blue-50
            text-blue-600

            transition-transform
            duration-300
            group-hover:scale-105

            dark:bg-blue-500/10
            dark:text-blue-400
          "
        >
          {icon}
        </div>


        {/* Status */}

        <div
          className="
            flex
            items-center
            gap-1.5
            rounded-full
            bg-emerald-50
            px-2.5
            py-1
            text-xs
            font-semibold
            text-emerald-600

            dark:bg-emerald-500/10
            dark:text-emerald-400
          "
        >

          {/* Status dot */}

          <span
            className="
              h-1.5
              w-1.5
              rounded-full
              bg-emerald-500
            "
          />

          Active

        </div>

      </div>


      {/* ================= TITLE ================= */}

      <div className="relative mt-6">

        <p
          className="
            text-sm
            font-medium
            text-gray-500

            dark:text-gray-400
          "
        >
          {title}
        </p>


        {/* ================= VALUE ================= */}

        <p
          className="
            mt-2
            text-3xl
            font-bold
            tracking-tight
            text-gray-900

            dark:text-white

            sm:text-4xl
          "
        >
          {value}
        </p>


        {/* ================= SUBTITLE ================= */}

        <p
          className="
            mt-2
            text-xs
            font-medium
            text-gray-400

            dark:text-gray-500

            sm:text-sm
          "
        >
          {subtitle}
        </p>

      </div>


      {/* Bottom accent */}

      <div
        className="
          absolute
          bottom-0
          left-0
          h-1
          w-0
          bg-blue-600
          transition-all
          duration-300
          group-hover:w-full
        "
      />

    </div>
  );
};

export default StatCard;