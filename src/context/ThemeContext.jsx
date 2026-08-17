import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "system";
  });

  useEffect(() => {

    const root = document.documentElement;

    const applyTheme = () => {

      let darkMode = false;

      if (theme === "dark") {
        darkMode = true;
      }

      if (theme === "system") {
        darkMode = window.matchMedia(
          "(prefers-color-scheme: dark)"
        ).matches;
      }

      if (darkMode) {
        root.classList.add("dark");
      } else {
        root.classList.remove("dark");
      }
    };

    applyTheme();

    if (theme === "system") {

      const mediaQuery = window.matchMedia(
        "(prefers-color-scheme: dark)"
      );

      mediaQuery.addEventListener(
        "change",
        applyTheme
      );

      return () => {
        mediaQuery.removeEventListener(
          "change",
          applyTheme
        );
      };
    }

    localStorage.setItem("theme", theme);

  }, [theme]);


  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};


export const useTheme = () => {
  return useContext(ThemeContext);
};


export default ThemeContext;