import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "theme";

// The initial value is applied to <html data-theme> by the inline script in
// public/index.html before React loads, so there is no flash of the wrong theme.
export function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "dark"
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = useCallback(
    () => setTheme((t) => (t === "dark" ? "light" : "dark")),
    []
  );

  return { theme, toggleTheme };
}
