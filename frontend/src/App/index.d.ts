import type { Params } from "react-router-dom";

// 路由 handle 中约定的页面信息
export interface RouteHandle {
  title?: string | ((params: Params) => string | undefined);
  // 滚动时 Header 是否保持显示
  stickyHeader?: boolean;
}
