export interface FeedbackItem {
  id: number;
  content: string;
  created_at: string;
}

export interface FeedbackPage {
  items: FeedbackItem[];
  total: number;
  page: number;
  page_count: number;
}
