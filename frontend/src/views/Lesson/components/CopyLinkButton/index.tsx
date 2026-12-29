import { useState } from "react";
import { copyText } from "@/utils/copyText";
import styles from "./index.module.scss";

const COPY_FEEDBACK_DURATION = 1500;

export default function CopyLinkButton() {
  const [label, setLabel] = useState("复制链接");

  const handleClick = async () => {
    setLabel((await copyText(window.location.href)) ? "已复制" : "复制失败");
    setTimeout(() => setLabel("复制链接"), COPY_FEEDBACK_DURATION);
  };

  return <button type="button" className={styles.button} onClick={handleClick}>{label}</button>;
}
