import { useEffect, useState } from "react";
import styles from "./index.module.scss";

const PREFIX = "Aspire to ";
const HIGHLIGHT = "inspire";
const MOTTO = `${PREFIX}${HIGHLIGHT} until I expire`;
const HIGHLIGHT_END = PREFIX.length + HIGHLIGHT.length;
const TYPING_INTERVAL = 150;

// 自动打字效果
export default function Motto() {
  const [length, setLength] = useState(0);

  useEffect(() => {
    if (length >= MOTTO.length) return undefined;

    const timer = setTimeout(() => setLength(length + 1), TYPING_INTERVAL);
    return () => clearTimeout(timer);
  }, [length]);

  const text = MOTTO.slice(0, length);
  return (
    <div className={styles.motto}>
      {text.slice(0, PREFIX.length)}
      <span className={styles.highlight}>{text.slice(PREFIX.length, HIGHLIGHT_END)}</span>
      {text.slice(HIGHLIGHT_END)}
    </div>
  );
}
