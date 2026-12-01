import {
  EXAM_DATES,
  FIRST_DATE,
  LAST_DATE,
  SCHEDULE_DATES,
  formatLongDate,
  localISODate,
  shiftDate,
} from "../lib/dates";
import type { BlockKind, DayPlan, Task } from "../types";
import { TaskItem } from "./TaskItem";

interface Props {
  plan: DayPlan;
  selectedDate: string;
  onSelectDate: (date: string) => void;
  onToggleTask: (taskId: string) => void;
  note: string;
  onNoteChange: (text: string) => void;
}

const BLOCK_STYLES: Record<BlockKind, { dot: string; chip: string }> = {
  primary: {
    dot: "bg-indigo-400",
    chip: "border-indigo-500/30 bg-indigo-500/10 text-indigo-300",
  },
  secondary: {
    dot: "bg-sky-400",
    chip: "border-sky-500/30 bg-sky-500/10 text-sky-300",
  },
  morning: {
    dot: "bg-emerald-400",
    chip: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  },
  afternoon: {
    dot: "bg-violet-400",
    chip: "border-violet-500/30 bg-violet-500/10 text-violet-300",
  },
  evening: {
    dot: "bg-orange-400",
    chip: "border-orange-500/30 bg-orange-500/10 text-orange-300",
  },
  daytime: {
    dot: "bg-rose-400",
    chip: "border-rose-500/30 bg-rose-500/10 text-rose-300",
  },
};

export function MissionView({
  plan,
  selectedDate,
  onSelectDate,
  onToggleTask,
  note,
  onNoteChange,
}: Props) {
  const inRange = SCHEDULE_DATES.includes(selectedDate);
  const navDate = inRange ? selectedDate : FIRST_DATE;
  const completed = plan.tasks.filter((task) => task.completed).length;
  const percent = plan.tasks.length ? (completed / plan.tasks.length) * 100 : 0;

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-8 sm:py-9">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div>
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-indigo-400">
              Today&apos;s Mission
            </span>
            {EXAM_DATES.has(plan.date) && (
              <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-amber-300">
                EXAM DAY
              </span>
            )}
          </div>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
            {formatLongDate(plan.date)}
          </h1>
          <p className="mt-2 text-sm text-zinc-400">{plan.title}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-label="Previous day"
            disabled={navDate <= FIRST_DATE}
            onClick={() => onSelectDate(shiftDate(navDate, -1))}
            className="grid h-10 w-10 place-items-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 transition hover:border-zinc-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-30 sm:h-9 sm:w-9"
          >
            ‹
          </button>
          <input
            type="date"
            value={selectedDate}
            min={FIRST_DATE}
            max={LAST_DATE}
            onChange={(event) => onSelectDate(event.target.value)}
            className="h-10 w-[150px] rounded-lg border border-zinc-800 bg-zinc-900 px-2 text-xs text-zinc-200 outline-none transition focus:border-indigo-500 sm:h-9 sm:w-auto sm:px-3 sm:text-sm"
          />
          <button
            type="button"
            aria-label="Next day"
            disabled={navDate >= LAST_DATE}
            onClick={() => onSelectDate(shiftDate(navDate, 1))}
            className="grid h-10 w-10 place-items-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 transition hover:border-zinc-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-30 sm:h-9 sm:w-9"
          >
            ›
          </button>
          <button
            type="button"
            onClick={() => onSelectDate(localISODate())}
            className="h-10 rounded-lg border border-zinc-800 bg-zinc-900 px-3 text-xs font-medium text-zinc-300 transition hover:border-zinc-600 hover:text-white sm:h-9"
          >
            Today
          </button>
        </div>
      </div>

      {!inRange && (
        <div className="mt-6 rounded-xl border border-indigo-500/25 bg-indigo-500/[0.06] px-4 py-3 text-sm text-indigo-200">
          The plan runs from 1–11 December 2026. Previewing the opening day.
        </div>
      )}

      {plan.exam_alert && (
        <div className="mt-6 rounded-xl border border-amber-500/30 bg-gradient-to-r from-amber-500/[0.10] to-transparent px-5 py-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-amber-400 px-2.5 py-1 text-[10px] font-bold tracking-wider text-zinc-950">
              EXAM ALERT
            </span>
            <span className="text-sm font-semibold text-amber-100">
              {plan.exam_alert.subject} · {plan.exam_alert.paper}
            </span>
          </div>
          <p className="mt-2 text-[13px] text-amber-100/75">{plan.exam_alert.note}</p>
        </div>
      )}

      <div className="mt-6 rounded-xl border border-zinc-800/80 bg-zinc-900/30 px-5 py-4">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold uppercase tracking-wider text-zinc-500">
            Daily progress
          </span>
          <span className="font-medium text-zinc-300">
            {completed} / {plan.tasks.length} tasks complete
          </span>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-zinc-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-400 to-emerald-400 transition-all duration-300"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      <div className="mt-6 space-y-5">
        {plan.blocks.map((block) => {
          const blockTasks = block.task_ids
            .map((id) => plan.tasks.find((task) => task.id === id))
            .filter((task): task is Task => Boolean(task));
          const done = blockTasks.filter((task) => task.completed).length;
          const styles = BLOCK_STYLES[block.kind];

          return (
            <section
              key={block.id}
              className="rounded-2xl border border-zinc-800/80 bg-zinc-900/30 p-5"
            >
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <span className={`h-2 w-2 rounded-full ${styles.dot}`} />
                <span
                  className={`rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${styles.chip}`}
                >
                  {block.kind}
                </span>
                <h2 className="text-base font-semibold text-zinc-100">
                  {block.label}
                </h2>
                <span className="ml-auto text-xs text-zinc-500">
                  {done}/{blockTasks.length} done
                </span>
              </div>
              <div className="space-y-2.5">
                {blockTasks.map((task) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={() => onToggleTask(task.id)}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <section className="mt-8 rounded-2xl border border-zinc-800/80 bg-zinc-900/30 p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-zinc-100">Personal notes</h2>
          <span className="text-xs text-zinc-500">Auto-saved on this device</span>
        </div>
        <textarea
          value={note}
          onChange={(event) => onNoteChange(event.target.value)}
          rows={4}
          placeholder="Anything you want to remember about today..."
          className="mt-4 w-full resize-y rounded-xl border border-zinc-800 bg-zinc-950/70 px-4 py-3 text-sm leading-relaxed text-zinc-200 outline-none transition placeholder:text-zinc-600 focus:border-indigo-500"
        />
      </section>
    </div>
  );
}
