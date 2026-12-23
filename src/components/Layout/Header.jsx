import searchIcon from "@/assets/images/search.png";
import styles from "./Header.module.styl";

const linkList = ["首页", "前端", "后端", "环境"];

export default function Header({ className = "" }) {
  return (
    <div className={`${styles.header} ${className}`}>
      <div className={styles["header-title"]}>
        <span>AI</span>
        <span>fisher</span>
        <span>s blog</span>
      </div>
      <div className={styles["header-content"]}>
        <div className={styles.link}>
          {/* 保留空格文本节点，使行内间距与原 Vue 模板一致 */}
          {linkList.map(title => (
            <span key={title}> {title} </span>
          ))}
        </div>
        <div className={styles.search}>
          <div className={styles["search-icon"]}>
            <img src={searchIcon} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
}
