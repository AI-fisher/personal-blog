import { Link } from "react-router-dom";
import type { PaginationProps } from "./index.d";
import styles from "./index.module.scss";

export default function Pagination({ page, pageCount, getPageLink }: PaginationProps) {
  if (pageCount <= 1) return null;

  return (
    <nav className={styles.pagination} aria-label="分页">
      {page > 1 ? (
        <Link to={getPageLink(page - 1)} aria-label="上一页">‹</Link>
      ) : (
        <span className={styles.disabled} aria-hidden="true">‹</span>
      )}
      {Array.from({ length: pageCount }, (_, index) => index + 1).map(number => (
        <Link
          key={number}
          to={getPageLink(number)}
          className={number === page ? styles.current : undefined}
          aria-current={number === page ? "page" : undefined}
        >
          {number}
        </Link>
      ))}
      {page < pageCount ? (
        <Link to={getPageLink(page + 1)} aria-label="下一页">›</Link>
      ) : (
        <span className={styles.disabled} aria-hidden="true">›</span>
      )}
    </nav>
  );
}
