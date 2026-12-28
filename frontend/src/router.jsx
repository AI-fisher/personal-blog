import { createHashRouter, Navigate } from "react-router-dom";
import App from "./App";
import Home from "./views/Home";
import Learn from "./views/Learn";

// 使用 hash 路由：GitHub Pages 不支持 history 模式的路径回退，刷新子页面会 404
export default createHashRouter([
  {
    element: <App />,
    children: [
      { path: "/", element: <Navigate to="/home" replace /> },
      { path: "/home", element: <Home />, handle: { title: "首页" } },
      { path: "/learn", element: <Learn /> },
      // 未匹配的路径仍显示布局，内容区为空
      { path: "*", element: null }
    ]
  }
]);
