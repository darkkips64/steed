import type { Chapter, ChapterStatus } from "../types";

interface Props {
  chapter: Chapter;
  onCycle: () => void;
}

const LABELS: Record<ChapterStatus, string> = {
  pending: "Pending",
  in_progress: "In progress",
  completed: "Completed",
};

const BADGES: Record<ChapterStatus, string> = {
  pending: "border-zinc-700 bg-zinc-800/70 text-zinc-400",
  in_progress: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  completed: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
};

const DOTS: Record<ChapterStatus, string> = {
  pending: "bg-zinc-600",
  in_progress: "bg-amber-400",
  completed: "bg-emerald-400",
};

export function ChapterRow({ chapter, onCycle }: Props) {
  return (
    <button
      type="button"
      onClick={onCycle}
      title="Click to cycle: Pending → In progress → Completed"
      className="flex w-full items-center gap-3 rounded-xl border border-zinc-800/80 bg-zinc-950/40 px-3 py-2.5 text-left transition hover:border-zinc-700 hover:bg-zinc-800/40"
    >
      <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${DOTS[chapter.status]}`} />
      <span
        className={`min-w-0 flex-1 text-[13px] leading-snug ${
          chapter.status === "completed" ? "text-zinc-500 line-through" : "text-zinc-200"
        }`}
      >
        {chapter.label}
      </span>
      <span
        className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-semibold ${BADGES[chapter.status]}`}
      >
        {LABELS[chapter.status]}
      </span>
    </button>
  );
}
