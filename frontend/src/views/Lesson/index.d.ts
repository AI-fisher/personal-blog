import type { Lesson } from "@/views/ZeroToFullstack/index.d";

export interface LessonData {
  lesson: Lesson;
  content: string;
}

export interface TocItem {
  id: string;
  text: string;
  isSub: boolean;
}
