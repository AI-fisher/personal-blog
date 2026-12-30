import { useEffect, useState, type FormEvent } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { createFeedback } from "./api";
import FeedbackList from "./components/FeedbackList";
import styles from "./index.module.scss";

const MAX_LENGTH = 500;

export default function Feedback() {
  const [params, setParams] = useSearchParams();
  const { key, state } = useLocation();
  const requested = Number(params.get("page"));
  const page = Number.isSafeInteger(requested) && requested > 0 && requested <= 2147483647 ? requested : 1;
  const [content, setContent] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const sending = status === "sending";
  const length = Array.from(content).length;
  const valid = content.trim().length > 0 && length <= MAX_LENGTH;

  useEffect(() => {
    if (state !== "feedback-page") window.scrollTo(0, 0);
  }, [key, state]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!valid || sending) return;
    const form = event.currentTarget;
    setStatus("sending");
    try {
      await createFeedback(content.trim());
    } catch {
      setStatus("error");
      return;
    }
    if (!form.isConnected) return;
    setContent("");
    setStatus("sent");
    // 即使当前就在第一页，也刷新列表，不额外增加历史记录。
    setParams({}, { replace: true });
  }

  return (
    <main className={styles.page}>
      <h1>你想<span>学什么</span>？</h1>
      <p>想了解的技术、想做的项目，或是学习中遇到的难题，都可以写在这里。</p>
      <form className={styles.form} onSubmit={submit}>
        <label htmlFor="feedback-content">学习反馈</label>
        <textarea
          id="feedback-content"
          rows={3}
          required
          readOnly={sending}
          placeholder="比如：想学习如何用 Django Ninja 给 React 项目写接口……"
          aria-describedby="feedback-notice feedback-count"
          aria-invalid={length > MAX_LENGTH}
          value={content}
          onChange={event => {
            setContent(event.target.value);
            setStatus("idle");
          }}
        />
        <div className={styles.actions}>
          <span id="feedback-notice">反馈将匿名公开，请勿填写个人信息。</span>
          <span id="feedback-count" className={length > MAX_LENGTH ? styles.error : undefined}>
            {length} / {MAX_LENGTH}
          </span>
          <button type="submit" disabled={!valid || sending}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M21 3 3 10l7 3 3 8 8-18ZM10 13 21 3" />
            </svg>
            {sending ? "提交中…" : "提交反馈"}
          </button>
        </div>
        <div role="status" className={styles.message}>
          {status === "sent" && state !== "feedback-page" && "提交成功，谢谢你的反馈！"}
          {status === "error" && <span className={styles.error}>提交失败，内容已保留，请稍后重试。</span>}
        </div>
      </form>
      <FeedbackList key={key} page={page} onRetry={() => setParams(params, { replace: true })} />
    </main>
  );
}
