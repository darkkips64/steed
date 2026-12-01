import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CountdownHeader, type View } from "./components/CountdownHeader";
import { MissionView } from "./components/MissionView";
import { RoadmapView } from "./components/RoadmapView";
import { SyllabusView } from "./components/SyllabusView";
import { SCHEDULE_DATES, localISODate } from "./lib/dates";
import { api } from "./lib/tauri";
import type { ChapterStatus, DayPlan, Exam, SyllabusSubject } from "./types";

export default function App() {
  const [view, setView] = useState<View>("today");
  const [selectedDate, setSelectedDate] = useState(() => localISODate());
  const [plans, setPlans] = useState<DayPlan[]>([]);
  const [subjects, setSubjects] = useState<SyllabusSubject[]>([]);
  const [exams, setExams] = useState<Exam[]>([]);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const noteTimers = useRef(new Map<string, number>());

  useEffect(() => {
    let active = true;
    Promise.all([
      Promise.all(SCHEDULE_DATES.map((date) => api.getPlan(date))),
      api.getSyllabus(),
      api.getExams(),
      api.getNotes(),
    ])
      .then(([loadedPlans, loadedSubjects, loadedExams, loadedNotes]) => {
        if (!active) return;
        setPlans(loadedPlans);
        setSubjects(loadedSubjects);
        setExams(loadedExams);
        setNotes(loadedNotes);
      })
      .catch((reason) => {
        if (active) setError(String(reason));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const timers = noteTimers.current;
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.clear();
    };
  }, []);

  const activePlan = useMemo(
    () => plans.find((plan) => plan.date === selectedDate) ?? plans[0] ?? null,
    [plans, selectedDate],
  );

  const handleToggle = useCallback((taskId: string) => {
    api
      .toggleTask(taskId)
      .then((completed) => {
        setPlans((current) =>
          current.map((plan) => ({
            ...plan,
            tasks: plan.tasks.map((task) =>
              task.id === taskId ? { ...task, completed } : task,
            ),
          })),
        );
      })
      .catch((reason) => setError(String(reason)));
  }, []);

  const handleStatus = useCallback((chapterId: string, status: ChapterStatus) => {
    setSubjects((current) =>
      current.map((subject) => ({
        ...subject,
        chapters: subject.chapters.map((chapter) =>
          chapter.id === chapterId ? { ...chapter, status } : chapter,
        ),
      })),
    );
    api
      .updateChapter(chapterId, status)
      .catch((reason) => setError(String(reason)));
  }, []);

  const handleNoteChange = useCallback(
    (text: string) => {
      if (!activePlan) return;
      const date = activePlan.date;
      setNotes((current) => ({ ...current, [date]: text }));

      const existing = noteTimers.current.get(date);
      if (existing !== undefined) window.clearTimeout(existing);
      noteTimers.current.set(
        date,
        window.setTimeout(() => {
          noteTimers.current.delete(date);
          api.saveNote(date, text).catch((reason) => setError(String(reason)));
        }, 400),
      );
    },
    [activePlan],
  );

  return (
    <div className="flex h-full flex-col bg-zinc-950 text-zinc-100">
      <CountdownHeader exams={exams} view={view} onViewChange={setView} />

      <main className="min-h-0 flex-1 overflow-y-auto">
        {error && (
          <div className="mx-auto mt-6 max-w-4xl px-4 sm:px-8">
            <div className="flex items-center justify-between gap-4 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
              <span>Something went wrong: {error}</span>
              <button
                type="button"
                onClick={() => setError(null)}
                className="rounded-md px-2 py-1 text-xs font-medium text-rose-200 hover:bg-rose-500/20"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {loading || !activePlan ? (
          <div className="grid h-full place-items-center">
            <div className="flex items-center gap-3 text-sm text-zinc-500">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-700 border-t-indigo-400" />
              Loading your plan...
            </div>
          </div>
        ) : view === "today" ? (
          <MissionView
            plan={activePlan}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
            onToggleTask={handleToggle}
            note={notes[activePlan.date] ?? ""}
            onNoteChange={handleNoteChange}
          />
        ) : view === "roadmap" ? (
          <RoadmapView
            plans={plans}
            selectedDate={selectedDate}
            onSelectDate={(date) => {
              setSelectedDate(date);
              setView("today");
            }}
          />
        ) : (
          <SyllabusView subjects={subjects} onStatusChange={handleStatus} />
        )}
      </main>

      <footer className="shrink-0 border-t border-zinc-800/60 px-4 py-2.5 text-[10px] text-zinc-600 sm:px-8 sm:text-[11px]">
        Steed · private by design — all progress lives in a local file on this device.
      </footer>
    </div>
  );
}
