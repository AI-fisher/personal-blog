import type { Category, Lesson, Tag } from "./index.d";
import lessonTagsJson from "./lessonTags.json";

const lessonTags: Record<string, string[]> = lessonTagsJson;

// 课程内容来自李勃老师的「零到全栈」，正文位于 views/Lesson/lessons 目录
export const COURSE_URL = "https://xn--ygr25xpohxwz.com/zero-to-fullstack/";

// 顺序与课节 id 的首位数字（模块编号）对应
const categoryNames = [
  "开发者起点",
  "系统与网络",
  "网页与版本控制",
  "现代前端工程",
  "API与后端",
  "依赖于数据持久化",
  "部署与运维上线"
];

// 侧栏默认展示的标签，其余标签展开后可见
const mainTagNames = ["全栈", "后端", "部署", "Nginx", "SSH", "API", "CORS", "前端", "Cookie", "FastAPI", "HTTP", "Python"];

// [id, 日期, 标题, 简介]
const rawLessons: [id: string, date: string, title: string, description: string][] = [
  ["1.1", "2026.04.03", "为什么在 AI 时代还要学全栈开发？", "先回答一个问题：今天 AI 已经越来越会写代码了，人为什么还要学习全栈开发？"],
  ["1.2", "2026.04.03", "这门课是怎么安排的", "你可能会有一个“我接下来会怎么学，最后能做出来什么？”的问题，而这节课就是先把整条路线图交到你手里。"],
  ["1.3", "2026.04.01", "课前准备", "让你能够顺利开始，而不是在真正开始之前就被各种问题打断。"],
  ["2.1", "2026.04.11", "认识你的电脑", "你当然会用电脑，但“会用软件”和“会在电脑里工作”，不是一回事。"],
  ["2.2", "2026.04.11", "终端与Linux直觉", "终端本质上只是另一种和电脑交互的方式。"],
  ["2.3", "2026.04.12", "互联网是怎么工作的", "网页不是凭空出现的。浏览器里看到的东西，总得先来自某个地方。"],
  ["2.4", "2026.04.18", "准备好云服务器", "上一节讲的那些概念——服务器、IP、端口——这一节全部亲手体验一遍。"],
  ["3.1", "2026.04.29", "前端基础——HTML", "代码能跑起来的那一刻，比任何解释都有说服力。"],
  ["3.2", "2026.04.29", "把HTML拆分成三个文件", "所有东西堆在一起的时候，麻烦还不够明显。拆开了，才能看清各自是什么。"],
  ["3.3", "2026.05.31", "Git 入门：给代码设置存档点", "先把本地版本管理跑通：仓库、暂存区、提交记录与 .gitignore。"],
  ["3.4", "2026.05.31", "GitHub 与远程同步", "把本地仓库连接到 GitHub：SSH、remote、push、后续日常同步。"],
  ["3.5", "2026.06.01", "把网页发布到公网", "把网页发布到公网：服务器 SSH 信任、git clone、读懂 Nginx 配置、修改 root、跑通一次完整的更新链路。"],
  ["4.1", "2026.06.08", "现代前端第一步——模块化", "把越来越难维护的网页拆成模块，看清 import 和 export 为什么重要。"],
  ["4.2", "2026.06.15", "Vite, npm 与前端构建", "认识 Vite、npm 和前端构建，理解现代前端项目是怎样运行起来的。"],
  ["4.3", "2026.06.20", "React——前端开发新规则", "用 React 重新组织网页，理解组件化如何改变前端开发。"],
  ["4.4", "2026.06.26", "让数据驱动界面", "让数据决定页面显示什么，而不是手动修改页面上的每个元素。"],
  ["4.5", "2026.06.26", "Next.js——React 之上的生产级框架", "认识 Next.js 如何为 React 补上路由、预渲染与生产能力。"],
  ["4.6", "2026.06.29", "把前端项目发布到公网", "比较两种前端上线方式，并把 Next.js 项目真正发布到公网。"],
  ["5.1", "2026.07.02", "究竟什么是 API？", "亲手调用真实 API，看清一次请求、处理和响应是如何发生的。"],
  ["5.2", "2026.07.07", "Python 的安装和环境设置", "准备好 Python 后端环境，并用第一个程序调用 API。"],
  ["5.3", "2026.07.13", "看懂 HTTP，手搓 API", "拆开一次 HTTP 通信，并用 Python 手搓出第一个 API。"],
  ["5.4", "2026.07.23", "从手搓到框架，FastAPI 登场", "用 FastAPI 重写手搓的 API，体验框架替我们省掉了什么。"],
  ["5.5", "2026.07.28", "前后端联调与 CORS", "让 React 与 FastAPI 真正连起来，并解决跨域带来的问题。"],
  ["6.1", "2026.08.04", "第三方库和 PyPI", "学会寻找、判断和使用 Python 第三方库，不必每次都从零造轮子。"],
  ["6.2", "2026.08.05", "让网页真的会分析文字", "把第三方库接进网站，让网页真正完成拼音与情感分析。"],
  ["6.3", "2026.08.06", "数据库前传——数据都存在哪儿？", "先用文件保存数据，再亲眼看见它为什么会逐渐撑不住。"],
  ["6.4", "2026.08.20", "数据库正传——SQLite 与 SQL", "从文件走向 SQLite，学习用 SQL 安全地保存、查询和修改数据。"],
  ["6.5", "2026.08.28", "重构，在项目中使用 SQLite", "先给 main.py 分层、把存储拆进 storage.py，再把文件换成 SQLite——接口一行没破，前端毫无察觉。"],
  ["6.6", "2026.09.04", "状态与会话", "HTTP 天生无状态，服务器认不出人。用 UUID 发一个 session_id、让 cookie 替我们来回运送，把散落的请求认成同一个访客——每个人只看到自己的历史。"],
  ["7.1", "2026.09.13", "先上线——最朴素的部署方案", "第一次把全栈应用 zero-to-tech 发布到互联网。先用一个最朴素的部署方案，包含配置、环境、服务器操作等。"],
  ["7.2", "2026.10.06", "常驻与同源——systemd 与 Nginx 反向代理", "使用 systemd 和 Nginx 反向代理，用更优雅的方式实现 zero-to-tech 项目的部署，便于后续维护。"],
  ["7.3", "2026.10.19", "域名与 HTTPS", "给网站买域名、配解析，让 Nginx 认领名字；看懂 HTTPS 的握手、证书和 CA，用 certbot 申请 Let's Encrypt 证书，再给 cookie 加上 Secure。"],
  ["7.4", "2026.11.03", "看懂流量——访客日志与埋点", "读懂 Nginx 访客日志里的 IP、UA 和请求路径，认出搜索引擎、AI 爬虫和恶意嗅探；用 Nginx 挡掉坏请求，用 gzip 和长缓存提速，再给网站植入 Google Analytics 埋点统计访客。"],
  ["7.5", "2026.11.22", "把存储从 SQLite 切换到 PostgreSQL", "把已上线的文字实验室从 SQLite 切换到 PostgreSQL 16。先在本地彩排，再在线上迁移历史记录、核对数据并恢复服务。"],
  ["7.6", "2026.12.03", "自动化发布与 CI/CD", "从修改文字实验室首页的一个字开始，先用 Shell 脚本发布，再通过 GitHub Actions 构建前端、更新后端并验证部署。"]
];

export const lessons: Lesson[] = rawLessons.map(([id, date, title, description]) => ({
  id: id.replace(".", "-"),
  date,
  title: `模块 ${id}：${title}`,
  description,
  tags: lessonTags[id],
  category: categoryNames[Number(id.split(".")[0]) - 1],
  path: `/zero-to-fullstack/lessons/${id.replace(".", "-")}`,
  sourceUrl: `${COURSE_URL}lessons/module-${id.replace(".", "-")}/`
}));

export const categories: Category[] = categoryNames.map(name => ({
  name,
  count: lessons.filter(lesson => lesson.category === name).length
}));

const otherTagNames = [...new Set(lessons.flatMap(lesson => lesson.tags))].filter(
  name => !mainTagNames.includes(name)
);

export const tags: Tag[] = [...mainTagNames, ...otherTagNames].map(name => ({
  name,
  isMain: mainTagNames.includes(name),
  count: lessons.filter(lesson => lesson.tags.includes(name)).length
}));
