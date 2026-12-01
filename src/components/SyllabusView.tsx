import type { ChapterStatus, SyllabusSubject } from "../types";
import { ChapterRow } from "./ChapterRow";

interface Props {
  subjects: SyllabusSubject[];
  onStatusChange: (chapterId: string, status: ChapterStatus) => void;
}

const NEXT_STATUS: Record<ChapterStatus, ChapterStatus> = {
  pending: "in_progress",
  in_progress: "completed",
  completed: "pending",
};

export function SyllabusView({ subjects, onStatusChange }: Props) {
  const total = subjects.reduce((sum, subject) => sum + subject.chapters.length, 0);
  const completed = subjects.reduce(
    (sum, subject) =>
      sum + subject.chapters.filter((chapter) => chapter.status === "completed").length,
    0,
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-8 sm:py-9">
      <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-indigo-400">
        Syllabus checklist
      </span>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
        What&apos;s covered, what&apos;s left
      </h1>
      <p className="mt-2 text-sm text-zinc-400">
        Click a chapter to cycle Pending → In progress → Completed.
      </p>

      <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 py-2.5">
        <span className="text-xs font-medium text-zinc-400">Overall progress</span>
        <span className="font-mono text-sm font-semibold text-zinc-100">
          {completed}/{total} chapters
        </span>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        {subjects.map((subject) => {
          const done = subject.chapters.filter(
            (chapter) => chapter.status === "completed",
          ).length;
          const percent = subject.chapters.length
            ? (done / subject.chapters.length) * 100
            : 0;

          return (
            <section
              key={subject.id}
              className="rounded-2xl border border-zinc-800/80 bg-zinc-900/30 p-5"
            >
              <header className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-base font-semibold text-zinc-100">
                    {subject.name} <span className="text-zinc-500">· {subject.code}</span>
                  </h2>
                  <p className="mt-1 text-xs text-zinc-400">{subject.paper}</p>
                </div>
                <span className="shrink-0 rounded-lg border border-zinc-800 bg-zinc-950/60 px-2.5 py-1 text-xs font-semibold text-zinc-300">
                  {done}/{subject.chapters.length}
                </span>
              </header>

              <div className="mt-4 h-1 overflow-hidden rounded-full bg-zinc-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-400 to-emerald-400 transition-all duration-300"
                  style={{ width: `${percent}%` }}
                />
              </div>

              <div className="mt-4 space-y-2">
                {subject.chapters.map((chapter) => (
                  <ChapterRow
                    key={chapter.id}
                    chapter={chapter}
                    onCycle={() =>
                      onStatusChange(chapter.id, NEXT_STATUS[chapter.status])
                    }
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
