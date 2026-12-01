export type BlockKind =
  | "primary"
  | "secondary"
  | "morning"
  | "afternoon"
  | "evening"
  | "daytime";

export interface Task {
  id: string;
  title: string;
  detail: string;
  duration_min: number | null;
  completed: boolean;
}

export interface TaskBlock {
  id: string;
  label: string;
  kind: BlockKind;
  task_ids: string[];
}

export interface ExamAlert {
  subject: string;
  paper: string;
  note: string;
}

export interface DayPlan {
  date: string;
  title: string;
  exam_alert: ExamAlert | null;
  blocks: TaskBlock[];
  tasks: Task[];
  is_preview_fallback: boolean;
}

export interface Exam {
  id: string;
  label: string;
  subject: string;
  starts_at: string;
}

export type ChapterStatus = "pending" | "in_progress" | "completed";

export interface Chapter {
  id: string;
  label: string;
  status: ChapterStatus;
}

export interface SyllabusSubject {
  id: string;
  name: string;
  code: string;
  paper: string;
  chapters: Chapter[];
}
