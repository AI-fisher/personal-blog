import { Link } from "react-router-dom";
import type { LessonCardProps } from "./index.d";
import styles from "./index.module.scss";

export default function LessonCard({ lesson }: LessonCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.meta}>
        <span>课程</span>
        <time dateTime={lesson.date.replaceAll(".", "-")}>{lesson.date}</time>
      </div>
      <h2>
        <Link to={lesson.path}>{lesson.title}</Link>
      </h2>
      <p>{lesson.description}</p>
      <Link className={styles.more} to={lesson.path}>
        阅读全文 <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
