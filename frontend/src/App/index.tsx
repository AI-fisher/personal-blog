import { useEffect, useState } from "react";
import { Outlet, useMatches } from "react-router-dom";
import Header from "components/Layout/Header";
import Suspension from "components/Layout/Suspension";
import ThemeSwitch from "components/Layout/ThemeSwitch";
import { isPC } from "@/utils/judgeChannel";
import type { RouteHandle } from "./index.d";
import styles from "./index.module.scss";

const DEFAULT_TITLE = "Rico's blog";

export default function App() {
  const [isShow, setIsShow] = useState(true);
  const match = useMatches().at(-1);
  const handle = match?.handle as RouteHandle | undefined;
  const stickyHeader = handle?.stickyHeader ?? false;
  // title 可以是固定文案，也可以是根据路由参数生成标题的函数
  const title = (typeof handle?.title === "function" ? handle.title(match?.params ?? {}) : handle?.title) ?? DEFAULT_TITLE;

  useEffect(() => {
    document.title = title;
  }, [title]);

  useEffect(() => {
    const handleScroll = () => setIsShow(window.scrollY === 0);

    document.addEventListener("scroll", handleScroll, true);
    return () => document.removeEventListener("scroll", handleScroll, true);
  }, []);

  if (!isPC) {
    return (
      <div className={styles["is-mobile"]}>
        移动设备请跳转链接
        <ThemeSwitch />
      </div>
    );
  }

  return (
    <div className={styles["is-pc"]}>
      <Header className={isShow || stickyHeader ? styles.show : styles.hide} />
      <Outlet />
      <Suspension />
    </div>
  );
}
