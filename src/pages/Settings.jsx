import React from "react";
import {
  Moon,
  Sun,
  Monitor,
  Check,
} from "lucide-react";

import { useTheme } from "../context/ThemeContext";

const Settings = () => {
  const { theme, setTheme } = useTheme();

  const themeOptions = [
    {
      value: "light",
      title: "Light",
      description: "Use the light theme",
      icon: Sun,
    },
    {
      value: "dark",
      title: "Dark",
      description: "Use the dark theme",
      icon: Moon,
    },
    {
      value: "system",
      title: "System",
      description: "Follow your device preference",
      icon: Monitor,
    },
  ];

  const handleThemeChange = (value) => {
    setTheme(value);
  };

  return (
    <div className="mx-auto w-full max-w-4xl">

      {/* Header */}
      <div className="mb-6">

        <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
          Application
        </p>

        <h1 className="mt-1 text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
          Settings
        </h1>

        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Customize your Student Management System.
        </p>

      </div>

      {/* Appearance Card */}
      <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100 dark:bg-slate-800 dark:ring-slate-700 sm:p-6">

        <div className="mb-6">

          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Appearance
          </h2>

          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Choose how the application looks.
          </p>

        </div>

        {/* Theme Options */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

          {themeOptions.map((option) => {

            const Icon = option.icon;

            const isSelected = theme === option.value;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => handleThemeChange(option.value)}
                className={`
                  relative
                  rounded-2xl
                  border
                  p-5
                  text-left
                  transition
                  duration-200

                  ${
                    isSelected
                      ? "border-blue-500 bg-blue-50 ring-2 ring-blue-100 dark:border-blue-400 dark:bg-blue-950/40 dark:ring-blue-900"
                      : "border-gray-200 bg-gray-50 hover:border-gray-300 hover:bg-gray-100 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-700"
                  }
                `}
              >

                {/* Selected */}
                {isSelected && (
                  <div className="absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white">
                    <Check size={14} />
                  </div>
                )}

                {/* Icon */}
                <div
                  className={`
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-xl

                    ${
                      isSelected
                        ? "bg-blue-600 text-white"
                        : "bg-white text-gray-600 dark:bg-slate-800 dark:text-gray-300"
                    }
                  `}
                >
                  <Icon size={21} />
                </div>

                {/* Text */}
                <div className="mt-4">

                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {option.title}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    {option.description}
                  </p>

                </div>

              </button>
            );
          })}

        </div>

      </div>

      {/* Current Theme */}
      <div className="mt-6 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100 dark:bg-slate-800 dark:ring-slate-700">

        <p className="text-sm text-gray-500 dark:text-gray-400">
          Current theme
        </p>

        <p className="mt-1 text-lg font-semibold capitalize text-gray-900 dark:text-white">
          {theme}
        </p>

      </div>

    </div>
  );
};

export default Settings;