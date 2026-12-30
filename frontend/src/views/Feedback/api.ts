import type { FeedbackItem, FeedbackPage } from "./index.d";

const endpoint = "/api/feedback/";

function isFeedback(item: unknown): item is FeedbackItem {
  return typeof item === "object" && item !== null
    && "id" in item && Number.isSafeInteger(item.id)
    && "content" in item && typeof item.content === "string"
    && "created_at" in item && typeof item.created_at === "string" && !Number.isNaN(Date.parse(item.created_at));
}

export async function getFeedback(page: number, signal: AbortSignal): Promise<FeedbackPage> {
  const response = await fetch(`${endpoint}?page=${page}`, { signal });
  if (!response.ok) throw new Error("无法获取反馈列表");
  const data: FeedbackPage = await response.json();
  if (!Array.isArray(data?.items) || !data.items.every(isFeedback)
    || !Number.isSafeInteger(data.total) || data.total < 0
    || !Number.isSafeInteger(data.page_count) || !Number.isSafeInteger(data.page)
    || data.page < 1 || data.page > data.page_count) {
    throw new Error("反馈列表格式异常");
  }
  return data;
}

export async function createFeedback(content: string) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content })
  });
  if (response.status !== 201) throw new Error("反馈提交失败");
}
