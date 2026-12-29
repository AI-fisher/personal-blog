import { useEffect, useState } from "react";
import type { Theme } from "./index.d";
import styles from "./index.module.scss";

const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

function currentTheme(): Theme {
  const theme = document.documentElement.dataset.theme;
  if (theme === "light" || theme === "dark") return theme;
  return systemDark.matches ? "dark" : "light";
}

export default function ThemeSwitch() {
  const [theme, setTheme] = useState(currentTheme);
  const dark = theme === "dark";

  useEffect(() => {
    const sync = () => setTheme(currentTheme());
    systemDark.addEventListener("change", sync);
    return () => systemDark.removeEventListener("change", sync);
  }, []);

  function toggleTheme() {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // 浏览器拒绝存储时，保留本次访问的选择。
    }
  }

  return (
    <button
      type="button"
      className={styles.switch}
      role="switch"
      aria-label="深色模式"
      aria-checked={dark}
      title={dark ? "切换到浅色模式" : "切换到深色模式"}
      onClick={toggleTheme}
    >
      <span className={styles.thumb}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {dark ? (
            <path d="M21 14a9.5 9.5 0 0 1-11-11 9.5 9.5 0 1 0 11 11Z" fill="currentColor" />
          ) : (
            <>
              <circle cx="12" cy="12" r="5" fill="currentColor" />
              <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" stroke="currentColor" strokeWidth="2" />
            </>
          )}
        </svg>
      </span>
    </button>
  );
}
