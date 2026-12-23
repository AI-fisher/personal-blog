import { useEffect, useState } from "react";
import { Outlet, useMatches } from "react-router-dom";
import Header from "components/Layout/Header";
import Suspension from "components/Layout/Suspension";
import { isPC } from "@/utils/judgeChannel";
import "./App.styl";

const DEFAULT_TITLE = "AI-fisher's blog";

export default function App() {
  const [isShow, setIsShow] = useState(true);
  const title = useMatches().at(-1)?.handle?.title ?? DEFAULT_TITLE;

  useEffect(() => {
    document.title = title;
  }, [title]);

  useEffect(() => {
    const handleScroll = () => setIsShow(window.scrollY === 0);

    document.addEventListener("scroll", handleScroll, true);
    return () => document.removeEventListener("scroll", handleScroll, true);
  }, []);

  if (!isPC) {
    return <div className="is-mobile">移动设备请跳转链接</div>;
  }

  return (
    <div className="is-pc">
      <Header className={isShow ? "show" : "hide"} />
      <Outlet />
      <Suspension />
    </div>
  );
}
