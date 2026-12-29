import { useEffect, useState } from "react";
import styles from "./index.module.scss";

const MOTTO = "Aspire to inspire until I expire";
const TYPING_INTERVAL = 150;

// 自动打字效果
export default function Motto() {
  const [length, setLength] = useState(0);

  useEffect(() => {
    if (length >= MOTTO.length) return undefined;

    const timer = setTimeout(() => setLength(length + 1), TYPING_INTERVAL);
    return () => clearTimeout(timer);
  }, [length]);

  return <div className={styles.motto}>{MOTTO.slice(0, length)}_</div>;
}
