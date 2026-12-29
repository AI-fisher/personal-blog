import { useState, type CSSProperties } from "react";
import backEndIcon from "@/assets/icons/back_end.svg";
import copyLinkIcon from "@/assets/icons/copy_link.svg";
import environmentIcon from "@/assets/icons/environment.svg";
import frontEndIcon from "@/assets/icons/front_end.svg";
import githubIcon from "@/assets/icons/github.svg";
import homeIcon from "@/assets/icons/home.svg";
import telephoneIcon from "@/assets/icons/telephone.svg";
import topIcon from "@/assets/icons/top.svg";
import type { IconItem } from "./index.d";
import styles from "./index.module.scss";

// 与参考项目一致，链接均为占位的 "#"
const iconList: IconItem[] = [
  { title: "复制链接", pageUrl: "#", iconUrl: copyLinkIcon },
  { title: "首页", pageUrl: "#", iconUrl: homeIcon },
  { title: "回到顶部", pageUrl: "#", iconUrl: topIcon },
  { title: "前端", pageUrl: "#", iconUrl: frontEndIcon },
  { title: "后端", pageUrl: "#", iconUrl: backEndIcon },
  { title: "环境", pageUrl: "#", iconUrl: environmentIcon },
  { title: "电话", pageUrl: "#", iconUrl: telephoneIcon },
  { title: "GitHub", pageUrl: "#", iconUrl: githubIcon }
];

export default function Suspension() {
  const [isSpreadOut, setIsSpreadOut] = useState(false);

  return (
    <div className={styles.suspension}>
      <button
        className={styles.toggle}
        type="button"
        aria-label={isSpreadOut ? "收起快捷菜单" : "展开快捷菜单"}
        aria-expanded={isSpreadOut}
        onClick={() => setIsSpreadOut(prev => !prev)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {isSpreadOut ? (
            <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          ) : (
            <>
              <ellipse cx="4" cy="10" rx="2.1" ry="3" transform="rotate(-24 4 10)" />
              <ellipse cx="9" cy="6" rx="2.3" ry="3.3" transform="rotate(-10 9 6)" />
              <ellipse cx="15" cy="6" rx="2.3" ry="3.3" transform="rotate(10 15 6)" />
              <ellipse cx="20" cy="10" rx="2.1" ry="3" transform="rotate(24 20 10)" />
              <path d="M12 11c-2.4 0-3.5 1.7-5 3.5C5.6 16 4.4 17 5 19c1.1 3.5 4.8 1.3 7 1.3s5.9 2.2 7-1.3c.6-2-.6-3-2-4.5C15.5 12.7 14.4 11 12 11Z" />
            </>
          )}
        </svg>
      </button>
      {iconList.map((item, index) => (
        <div key={item.title} className={styles["list-item"]} inert={!isSpreadOut} style={{ "--i": index } as CSSProperties}>
          <a href={item.pageUrl} title={item.title}>
            <img src={item.iconUrl} alt={item.title} />
          </a>
        </div>
      ))}
    </div>
  );
}
