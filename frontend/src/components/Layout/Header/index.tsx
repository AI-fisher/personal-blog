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
        <Link to="/home" className={styles.brand}>
          <span>Rico</span>
          <span>&apos;s blog</span>
        </Link>
        <nav className={styles.nav}>
          {linkList.map(({ title, path }) =>
            path ? (
              <NavLink key={title} to={path} className={({ isActive }) => (isActive ? styles.active : "")}>
                {title}
              </NavLink>
            ) : (
              <span key={title}>{title}</span>
            )
          )}
        </nav>
        <div className={styles.actions}>
          <svg className={styles.search} viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </svg>
          <ThemeSwitch />
        </div>
      </div>
    </header>
  );
}
