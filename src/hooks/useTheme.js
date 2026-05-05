import { useEffect, useState } from "react";
import { LOCAL_STORAGE_KEYS } from "../utils/constants";

const THEME_LIGHT = "light";
const THEME_DARK = "dark";

function getPreferredTheme() {
  const storedTheme = window.localStorage.getItem(LOCAL_STORAGE_KEYS.theme);
  if (storedTheme === THEME_LIGHT || storedTheme === THEME_DARK) {
    return storedTheme;
  }

  const userPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  return userPrefersDark ? THEME_DARK : THEME_LIGHT;
}

export function useTheme() {
  const [theme, setTheme] = useState(getPreferredTheme);

  useEffect(() => {
    const root = document.documentElement;
    const isDarkMode = theme === THEME_DARK;
    root.classList.toggle("dark", isDarkMode);
    window.localStorage.setItem(LOCAL_STORAGE_KEYS.theme, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === THEME_LIGHT ? THEME_DARK : THEME_LIGHT,
    );
  };

  return {
    theme,
    toggleTheme,
  };
}
