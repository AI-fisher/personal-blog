import { createHashRouter, Navigate } from "react-router-dom";
import App from "./App";
import type { RouteHandle } from "./App/index.d";
import Home from "./views/Home";
import Feedback from "./views/Feedback";
import Learn from "./views/Learn";
import ZeroToFullstack from "./views/ZeroToFullstack";
import Lesson from "./views/Lesson";
import { findLesson, lessonLoader } from "./views/Lesson/lessonLoader";

// 使用 hash 路由：GitHub Pages 不支持 history 模式的路径回退，刷新子页面会 404
export default createHashRouter([
  {
    element: <App />,
    hydrateFallbackElement: <></>,
    children: [
      { path: "/", element: <Navigate to="/home" replace /> },
      { path: "/home", element: <Home />, handle: { title: "首页" } satisfies RouteHandle },
      {
        path: "/zero-to-fullstack",
        element: <ZeroToFullstack />,
        handle: { title: "零到全栈", stickyHeader: true } satisfies RouteHandle
      },
      {
        path: "/zero-to-fullstack/lessons/:lessonId",
        element: <Lesson />,
        loader: lessonLoader,
        handle: { title: ({ lessonId }) => findLesson(lessonId)?.title, stickyHeader: true } satisfies RouteHandle
      },
      {
        path: "/feedback",
        element: <Feedback />,
        handle: { title: "反馈", stickyHeader: true } satisfies RouteHandle
      },
      { path: "/learn", element: <Learn /> },
      // 未匹配的路径仍显示布局，内容区为空
      { path: "*", element: null }
    ]
  }
]);
