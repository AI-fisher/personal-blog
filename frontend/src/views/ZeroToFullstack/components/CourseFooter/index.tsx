import { Link } from "react-router-dom";
import { COURSE_URL } from "../../courseData";
import type { CourseFooterProps } from "./index.d";
import styles from "./index.module.scss";

export default function CourseFooter({ sourceUrl = COURSE_URL }: CourseFooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.links}>
        <Link to="/home">Rico&apos;s blog</Link>
        <Link to="/zero-to-fullstack">零到全栈</Link>
        <a href="https://github.com/AI-fisher" target="_blank" rel="noopener noreferrer">GitHub</a>
      </div>
      <p>
        课程内容 © 李勃老师，
        <a href={sourceUrl} target="_blank" rel="noopener noreferrer">查看原文</a>
      </p>
    </footer>
  );
}
