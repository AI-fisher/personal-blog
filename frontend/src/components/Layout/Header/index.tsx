import { Link, NavLink } from "react-router-dom";
import ThemeSwitch from "../ThemeSwitch";
import type { HeaderProps, LinkItem } from "./index.d";
import styles from "./index.module.scss";

// 没有 path 的栏目尚未实现对应页面，仅作占位
const linkList: LinkItem[] = [
  { title: "首页", path: "/home" },
  { title: "零到全栈", path: "/zero-to-fullstack" },
  { title: "前端" },
  { title: "后端" },
  { title: "环境" }
];

export default function Header({ className = "" }: HeaderProps) {
  return (
    <header className={`${styles.header} ${className}`}>
      <div className={styles.inner}>
        <Link to="/home" className={styles.brand} aria-label="Rico's blog">
          <svg className={styles.paw} viewBox="0 0 32 32" aria-hidden="true">
            <ellipse cx="5" cy="13" rx="3" ry="4.1" transform="rotate(-26 5 13)" />
            <ellipse cx="12" cy="7" rx="3.2" ry="4.6" transform="rotate(-9 12 7)" />
            <ellipse cx="20" cy="7" rx="3.2" ry="4.6" transform="rotate(9 20 7)" />
            <ellipse cx="27" cy="13" rx="3" ry="4.1" transform="rotate(26 27 13)" />
            <path
              fillRule="evenodd"
              d="M16 13c-3.9 0-5.1 3-8.1 6.1C3 24.2 5.8 30 11 28.7c4.4-1.1 5.6-1.1 10 0 5.2 1.3 8-4.5 3.1-9.6C21.1 16 19.9 13 16 13Zm0 11.6c-1.3-1-4.1-2.9-4.1-4.7 0-2.3 2.9-2.9 4.1-.9 1.2-2 4.1-1.4 4.1.9 0 1.8-2.8 3.7-4.1 4.7Z"
            />
          </svg>
          <span>Rico</span>
          <span className={styles.suffix}>&apos;s blog</span>
        </Link>
        <nav className={styles.nav} aria-label="主导航">
          {linkList.map(({ title, path }) =>
            path ? (
              <NavLink key={title} to={path}>{title}</NavLink>
            ) : (
              <span key={title}>{title}</span>
            )
          )}
        </nav>
        <div className={styles.actions}>
          <svg className={styles.search} viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="7.2" />
            <path d="m16 16 5 5" />
          </svg>
          <ThemeSwitch />
        </div>
      </div>
    </header>
  );
}
