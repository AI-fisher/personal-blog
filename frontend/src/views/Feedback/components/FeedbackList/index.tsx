import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { getFeedback } from "../../api";
import type { FeedbackPage } from "../../index.d";
import type { FeedbackListProps } from "./index.d";
import styles from "./index.module.scss";

const dateFormat = new Intl.DateTimeFormat("zh-CN", { dateStyle: "medium", timeStyle: "short" });

export default function FeedbackList({ page, onRetry }: FeedbackListProps) {
  const [result, setResult] = useState<FeedbackPage | "error" | null>(null);
  const list = useRef<HTMLElement>(null);
  const { state } = useLocation();

  useEffect(() => {
    const controller = new AbortController();
    getFeedback(page, controller.signal).then(setResult).catch(() => {
      if (!controller.signal.aborted) setResult("error");
    });
    return () => controller.abort();
  }, [page]);

  useEffect(() => {
    if (result && state === "feedback-page") list.current?.scrollIntoView();
  }, [result, state]);

  const data = result === "error" ? null : result;
  return (
    <section ref={list} className={styles.list} aria-labelledby="feedback-list" aria-busy={result === null}>
      <h2 id="feedback-list">
        全部反馈
        {data && <span>{data.total}</span>}
        <small>最新优先</small>
      </h2>
      {result === null && <p role="status">正在加载反馈…</p>}
      {result === "error" && (
        <p role="alert">暂时无法加载反馈。<button onClick={onRetry}>重新加载</button></p>
      )}
      {data?.total === 0 && <p>还没有反馈，来写下第一个想学的主题吧！</p>}
      {data?.items.map(item => (
        <article key={item.id}>
          <div>
            <span>#{item.id}</span>
            <time dateTime={item.created_at}>{dateFormat.format(new Date(item.created_at))}</time>
          </div>
          <p>{item.content}</p>
        </article>
      ))}
      {data && data.page_count > 1 && (
        <nav aria-label="反馈分页">
          {data.page > 1 ? <Link state="feedback-page" to={`?page=${data.page - 1}`}>上一页</Link> : <span>上一页</span>}
          <span aria-current="page">第 {data.page} / {data.page_count} 页</span>
          {data.page < data.page_count ? <Link state="feedback-page" to={`?page=${data.page + 1}`}>下一页</Link> : <span>下一页</span>}
        </nav>
      )}
    </section>
  );
}
