import { useState, type CSSProperties } from "react";
import addIcon from "@/assets/icons/add.svg";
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
    <div className={`${styles.suspension} ${isSpreadOut ? styles["is-active"] : ""}`}>
      <div className={styles.toggle} onClick={() => setIsSpreadOut(prev => !prev)}>
        <img src={addIcon} alt="展开菜单" />
      </div>
      {iconList.map((item, index) => (
        <div key={item.title} className={styles["list-item"]} style={{ "--i": index } as CSSProperties}>
          <a href={item.pageUrl}>
            <img src={item.iconUrl} alt={item.title} />
          </a>
        </div>
      ))}
    </div>
  );
}
