import { useEffect, useMemo, useRef, type MouseEvent } from "react";
import { Link, useLoaderData } from "react-router-dom";
import { copyText } from "@/utils/copyText";
import CourseFooter from "@/views/ZeroToFullstack/components/CourseFooter";
import CopyLinkButton from "./components/CopyLinkButton";
import type { LessonData, TocItem } from "./index.d";
import styles from "./index.module.scss";

const COPY_FEEDBACK_DURATION = 1500;

// 从正文提取目录，并给代码块加上复制按钮
function parseContent(content: string) {
  const { body } = new DOMParser().parseFromString(content, "text/html");

  body.querySelectorAll(".highlight").forEach(block => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.copy = "";
    button.textContent = "复制";
    block.append(button);
  });

  const toc: TocItem[] = [...body.querySelectorAll("h2[id], h3[id]")].map(heading => ({
    id: heading.id,
    text: heading.textContent,
    isSub: heading.tagName === "H3"
  }));

  return { html: body.innerHTML, toc };
}

export default function Lesson() {
  const { lesson, content } = useLoaderData<LessonData>();
  const { html, toc } = useMemo(() => parseContent(content), [content]);
  // 保持引用不变，避免重新渲染时重置正文 DOM
  const innerHtml = useMemo(() => ({ __html: html }), [html]);
  const tocRef = useRef<HTMLElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    tocRef.current?.scrollTo(0, 0);
  }, [lesson.id]);

  const handleContentClick = async (event: MouseEvent<HTMLDivElement>) => {
    const button = (event.target as Element).closest("[data-copy]");
    const code = button?.parentElement?.querySelector("code");
    if (!button || !code) return;

    const isCopied = await copyText(code.textContent);
    if (!isCopied) window.getSelection()?.selectAllChildren(code);
    button.textContent = isCopied ? "已复制" : "已选中，请手动复制";
    setTimeout(() => {
      button.textContent = "复制";
    }, COPY_FEEDBACK_DURATION);
  };

  // 项目使用 hash 路由，不能用 #id 链接跳转，改为直接滚动
  const scrollToHeading = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className={styles.page}>
      <div className={styles.layout}>
        <main>
          <p className={styles.kicker}>
            <Link to="/zero-to-fullstack">零到全栈</Link> · 课程
          </p>
          <h1>{lesson.title}</h1>
          <div className={styles.meta}>
            <Link to={`/zero-to-fullstack?${new URLSearchParams({ category: lesson.category })}`}>
              {lesson.category}
            </Link>
            <time dateTime={lesson.date.replaceAll(".", "-")}>{lesson.date}</time>
          </div>
          {/* 正文是仓库内的静态文件，导入时已按白名单清洗，不含脚本和用户输入 */}
          <div
            key={lesson.id}
            className={styles.content}
            onClick={handleContentClick}
            dangerouslySetInnerHTML={innerHtml}
          />
          <div className={styles.bottom}>
            <div className={styles.tags}>
              {lesson.tags.map(tag => (
                <Link key={tag} to={`/zero-to-fullstack?${new URLSearchParams({ tag })}`}>{tag}</Link>
              ))}
            </div>
            <CopyLinkButton />
          </div>
        </main>

        <aside ref={tocRef} className={styles.toc} aria-label="本页目录">
          <p>本页目录</p>
          <ol>
            {toc.map(({ id, text, isSub }) => (
              <li key={id} className={isSub ? styles.sub : undefined}>
                <button type="button" onClick={() => scrollToHeading(id)}>{text}</button>
              </li>
            ))}
          </ol>
        </aside>
      </div>
      <CourseFooter sourceUrl={lesson.sourceUrl} />
    </div>
  );
}
