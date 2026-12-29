import { redirect, type LoaderFunctionArgs } from "react-router-dom";
import { lessons } from "@/views/ZeroToFullstack/courseData";
import type { LessonData } from "./index.d";

// 每节正文单独打包，进入对应页面时才加载
const contentLoaders = import.meta.glob<string>("./lessons/*.html", { query: "?raw", import: "default" });

export const findLesson = (id?: string) => lessons.find(lesson => lesson.id === id);

export async function lessonLoader({ params }: LoaderFunctionArgs): Promise<LessonData | Response> {
  const lesson = findLesson(params.lessonId);
  if (!lesson) return redirect("/zero-to-fullstack");

  return { lesson, content: await contentLoaders[`./lessons/${lesson.id}.html`]() };
}
