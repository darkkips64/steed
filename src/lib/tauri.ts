import { invoke } from "@tauri-apps/api/core";
import type { ChapterStatus, DayPlan, Exam, SyllabusSubject } from "../types";

export const api = {
  getPlan: (date: string) => invoke<DayPlan>("get_todays_plan", { date }),
  toggleTask: (taskId: string) =>
    invoke<boolean>("toggle_task_completion", { taskId }),
  getSyllabus: () => invoke<SyllabusSubject[]>("get_syllabus_progress"),
  updateChapter: (chapterId: string, status: ChapterStatus) =>
    invoke<void>("update_chapter_status", { chapterId, status }),
  getNotes: () => invoke<Record<string, string>>("get_notes"),
  saveNote: (date: string, note: string) =>
    invoke<void>("save_note", { date, note }),
  getExams: () => invoke<Exam[]>("get_exam_schedule"),
};
