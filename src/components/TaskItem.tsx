import type { Task } from "../types";

interface Props {
  task: Task;
  onToggle: () => void;
}

export function TaskItem({ task, onToggle }: Props) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={task.completed}
      className={`group flex w-full items-start gap-3.5 rounded-xl border px-4 py-3.5 text-left transition ${
        task.completed
          ? "border-emerald-500/25 bg-emerald-500/[0.05]"
          : "border-zinc-800 bg-zinc-900/40 hover:border-zinc-700 hover:bg-zinc-800/50"
      }`}
    >
      <span
        className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border-2 transition ${
          task.completed
            ? "border-emerald-400 bg-emerald-400 text-zinc-950"
            : "border-zinc-600 group-hover:border-zinc-400"
        }`}
      >
        {task.completed && (
          <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
            <path
              d="M4 10.5l4 4 8-9"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>

      <span className="min-w-0 flex-1">
        <span
          className={`block text-[15px] font-medium leading-snug ${
            task.completed ? "text-zinc-500 line-through" : "text-zinc-100"
          }`}
        >
          {task.title}
        </span>
        <span className="mt-1 block text-[13px] leading-relaxed text-zinc-400">
          {task.detail}
        </span>
      </span>

      {task.duration_min !== null && (
        <span className="shrink-0 rounded-full border border-zinc-700/70 bg-zinc-800/60 px-2.5 py-1 text-[11px] font-semibold text-zinc-300">
          {task.duration_min} min
        </span>
      )}
    </button>
  );
}
