use crate::models::{BlockKind, DayPlan, ExamAlert, Task, TaskBlock};

pub const DEFAULT_DATE: &str = "2026-12-01";

fn task(id: &str, title: &str, detail: &str, duration_min: Option<u32>) -> Task {
    Task {
        id: id.to_string(),
        title: title.to_string(),
        detail: detail.to_string(),
        duration_min,
        completed: false,
    }
}

fn block(id: &str, label: &str, kind: BlockKind, task_ids: &[&str]) -> TaskBlock {
    TaskBlock {
        id: id.to_string(),
        label: label.to_string(),
        kind,
        task_ids: task_ids.iter().map(|value| value.to_string()).collect(),
    }
}

fn alert(subject: &str, paper: &str, note: &str) -> Option<ExamAlert> {
    Some(ExamAlert {
        subject: subject.to_string(),
        paper: paper.to_string(),
        note: note.to_string(),
    })
}

pub fn get_plan(date: &str) -> Option<DayPlan> {
    let (title, exam_alert, blocks, tasks): (
        &str,
        Option<ExamAlert>,
        Vec<TaskBlock>,
        Vec<Task>,
    ) = match date {
        "2026-12-01" => (
            "Physics P2 papers + Math P5 foundations",
            None,
            vec![
                block("primary", "Primary Focus", BlockKind::Primary, &["2026-12-01-physics-p2"]),
                block("secondary", "Secondary / Early Prep", BlockKind::Secondary, &["2026-12-01-math-p5"]),
            ],
            vec![
                task(
                    "2026-12-01-physics-p2",
                    "Physics P2 — Timed Past Papers",
                    "Chapters 1–8 under exam conditions. Focus on structure, timing and showing full working.",
                    None,
                ),
                task(
                    "2026-12-01-math-p5",
                    "Math P5 — Data Representation & Permutations/Combinations",
                    "45 minutes of focused practice.",
                    Some(45),
                ),
            ],
        ),
        "2026-12-02" => (
            "Physics P2 polish + Math P5 probability",
            None,
            vec![
                block("primary", "Primary Focus", BlockKind::Primary, &["2026-12-02-physics-p2"]),
                block("secondary", "Secondary / Early Prep", BlockKind::Secondary, &["2026-12-02-math-p5"]),
            ],
            vec![
                task(
                    "2026-12-02-physics-p2",
                    "Physics P2 — Final Formula & Structured Question Revision",
                    "Consolidate the formulae, then work through structured questions under timed conditions.",
                    None,
                ),
                task(
                    "2026-12-02-math-p5",
                    "Math P5 — Basic & Conditional Probability",
                    "45 minutes. Pay special attention to tree diagrams and conditional wording.",
                    Some(45),
                ),
            ],
        ),
        "2026-12-03" => (
            "Physics P2 exam day — then light Math P5",
            alert(
                "Physics",
                "Paper 2",
                "Exam day. Arrive early with calculator, ruler and your prepared formula sheet.",
            ),
            vec![
                block("morning", "Morning", BlockKind::Morning, &["2026-12-03-exam-physics-p2"]),
                block("afternoon", "Afternoon", BlockKind::Afternoon, &["2026-12-03-rest"]),
                block("evening", "Evening", BlockKind::Evening, &["2026-12-03-math-p5"]),
            ],
            vec![
                task(
                    "2026-12-03-exam-physics-p2",
                    "Physics P2 — Exam",
                    "Morning paper. Give it your full focus, then leave it behind.",
                    None,
                ),
                task(
                    "2026-12-03-rest",
                    "Rest & Reset",
                    "Take it easy this afternoon — you have earned it.",
                    None,
                ),
                task(
                    "2026-12-03-math-p5",
                    "Math P5 — Discrete Random Variables, Binomial & Normal Distributions",
                    "1.5 hours of gentle revision after the exam. Keep it low-pressure.",
                    Some(90),
                ),
            ],
        ),
        "2026-12-04" => (
            "Math P1 papers + CS P1 theory + Math P5 drills",
            None,
            vec![
                block("morning", "Morning", BlockKind::Morning, &["2026-12-04-math-p1"]),
                block("afternoon", "Afternoon", BlockKind::Afternoon, &["2026-12-04-cs-p1"]),
                block("secondary", "Secondary / Early Prep", BlockKind::Secondary, &["2026-12-04-math-p5"]),
            ],
            vec![
                task(
                    "2026-12-04-math-p1",
                    "Math P1 — Past Papers (Chapters 1–6)",
                    "Full past paper practice. Review every mistake before moving on.",
                    None,
                ),
                task(
                    "2026-12-04-cs-p1",
                    "CS P1 — Theory (Chapters 1–4)",
                    "Information representation, number systems, architecture and instruction sets.",
                    None,
                ),
                task(
                    "2026-12-04-math-p5",
                    "Math P5 — Past Paper Drills",
                    "1 hour of timed past paper questions.",
                    Some(60),
                ),
            ],
        ),
        "2026-12-05" => (
            "Calculus + CS P1 theory + Math P5 timing",
            None,
            vec![
                block("morning", "Morning", BlockKind::Morning, &["2026-12-05-math-p1"]),
                block("afternoon", "Afternoon", BlockKind::Afternoon, &["2026-12-05-cs-p1"]),
                block("secondary", "Secondary / Early Prep", BlockKind::Secondary, &["2026-12-05-math-p5"]),
            ],
            vec![
                task(
                    "2026-12-05-math-p1",
                    "Math P1 — Calculus: Integration & Differentiation",
                    "Work through the full range of calculus question types.",
                    None,
                ),
                task(
                    "2026-12-05-cs-p1",
                    "CS P1 — Theory (Chapters 5–8)",
                    "Assembly, data representation, communication and databases.",
                    None,
                ),
                task(
                    "2026-12-05-math-p5",
                    "Math P5 — Timed Section Practice",
                    "1 hour practising complete sections against the clock.",
                    Some(60),
                ),
            ],
        ),
        "2026-12-06" => (
            "Final review day before the double exams",
            None,
            vec![
                block("morning", "Morning", BlockKind::Morning, &["2026-12-06-math-p1"]),
                block("afternoon", "Afternoon", BlockKind::Afternoon, &["2026-12-06-cs-p1"]),
                block("secondary", "Secondary / Early Prep", BlockKind::Secondary, &["2026-12-06-math-p5"]),
            ],
            vec![
                task(
                    "2026-12-06-math-p1",
                    "Math P1 — Final Review",
                    "Revisit weak spots only. No new material today.",
                    None,
                ),
                task(
                    "2026-12-06-cs-p1",
                    "CS P1 — Definitions & Past Papers",
                    "Sharpen key definitions and complete one timed paper.",
                    None,
                ),
                task(
                    "2026-12-06-math-p5",
                    "Math P5 — Formula Review",
                    "45 minutes on the formulae you always need to recall.",
                    Some(45),
                ),
            ],
        ),
        "2026-12-07" => (
            "Double exam day — keep the evening light",
            alert(
                "Mathematics + Computer Science",
                "P1 & P1",
                "Double exam day. Check both venues and start times, and pack the night before.",
            ),
            vec![
                block("daytime", "Daytime", BlockKind::Daytime, &["2026-12-07-exams"]),
                block("evening", "Evening (1h)", BlockKind::Evening, &[
                    "2026-12-07-math-p5",
                    "2026-12-07-cs-p2",
                ]),
            ],
            vec![
                task(
                    "2026-12-07-exams",
                    "Double Exam Day — Math P1 & CS P1",
                    "Stay steady between papers. Do not discuss the first paper with anyone.",
                    None,
                ),
                task(
                    "2026-12-07-math-p5",
                    "Light Math P5 — Formula Review",
                    "30 minutes, no heavy problem solving.",
                    Some(30),
                ),
                task(
                    "2026-12-07-cs-p2",
                    "CS P2 — Pseudocode Warm-up",
                    "30 minutes reading pseudocode and tracing short algorithms.",
                    Some(30),
                ),
            ],
        ),
        "2026-12-08" => (
            "Math P5 exam day — CS P2 prep",
            alert(
                "Mathematics",
                "Paper 5",
                "Exam day. Read each question twice and present working clearly.",
            ),
            vec![
                block("morning", "Morning", BlockKind::Morning, &["2026-12-08-exam-math-p5"]),
                block("afternoon", "Afternoon / Evening", BlockKind::Afternoon, &["2026-12-08-cs-p2"]),
            ],
            vec![
                task(
                    "2026-12-08-exam-math-p5",
                    "Math P5 — Exam",
                    "Morning paper. Trust your preparation.",
                    None,
                ),
                task(
                    "2026-12-08-cs-p2",
                    "CS P2 — Pseudocode, Trace Tables, Arrays & File Handling",
                    "Rebuild the core Paper 2 skills in the afternoon and evening.",
                    None,
                ),
            ],
        ),
        "2026-12-09" => (
            "CS P2 exam day — Physics P1 chapters 9 & 10",
            alert(
                "Computer Science",
                "Paper 2",
                "Exam day. Keep pseudocode syntax and trace-table conventions fresh in mind.",
            ),
            vec![
                block("morning", "Morning", BlockKind::Morning, &["2026-12-09-exam-cs-p2"]),
                block("afternoon", "Afternoon", BlockKind::Afternoon, &["2026-12-09-physics-ch9"]),
                block("evening", "Evening", BlockKind::Evening, &["2026-12-09-physics-ch10"]),
            ],
            vec![
                task(
                    "2026-12-09-exam-cs-p2",
                    "CS P2 — Exam",
                    "Morning paper. Give it everything.",
                    None,
                ),
                task(
                    "2026-12-09-physics-ch9",
                    "Physics P1 — Chapter 9: Electricity",
                    "Charge, current, potential difference, resistance and circuit calculations.",
                    None,
                ),
                task(
                    "2026-12-09-physics-ch10",
                    "Physics P1 — Chapter 10: D.C. Circuits",
                    "Series and parallel circuits, internal resistance and potential dividers.",
                    None,
                ),
            ],
        ),
        "2026-12-10" => (
            "Physics P1 full-syllabus MCQ sprint",
            None,
            vec![
                block("primary", "Primary Focus", BlockKind::Primary, &["2026-12-10-physics-p1"]),
                block("secondary", "Secondary / Early Prep", BlockKind::Secondary, &["2026-12-10-mcq-drills"]),
            ],
            vec![
                task(
                    "2026-12-10-physics-p1",
                    "Physics P1 — Full Syllabus Timed MCQ Past Papers",
                    "Complete timed multiple-choice papers across the whole syllabus.",
                    None,
                ),
                task(
                    "2026-12-10-mcq-drills",
                    "Electricity & D.C. Circuits — MCQ Drills",
                    "Extra reps on the two chapters you revised yesterday.",
                    None,
                ),
            ],
        ),
        "2026-12-11" => (
            "Physics P1 exam day — final paper",
            alert(
                "Physics",
                "Paper 1",
                "The last paper. Quick formula check, then give it everything.",
            ),
            vec![
                block("morning", "Morning", BlockKind::Morning, &[
                    "2026-12-11-formula-check",
                    "2026-12-11-exam-physics-p1",
                ]),
            ],
            vec![
                task(
                    "2026-12-11-formula-check",
                    "Quick MCQ Formula Check",
                    "A short, calm run-through of the formulae and MCQ traps.",
                    Some(20),
                ),
                task(
                    "2026-12-11-exam-physics-p1",
                    "Physics P1 — Exam",
                    "Morning paper. Finish strong.",
                    None,
                ),
            ],
        ),
        _ => return None,
    };

    Some(DayPlan {
        date: date.to_string(),
        title: title.to_string(),
        exam_alert,
        blocks,
        tasks,
        is_preview_fallback: false,
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    const ALL_DATES: [&str; 11] = [
        "2026-12-01",
        "2026-12-02",
        "2026-12-03",
        "2026-12-04",
        "2026-12-05",
        "2026-12-06",
        "2026-12-07",
        "2026-12-08",
        "2026-12-09",
        "2026-12-10",
        "2026-12-11",
    ];

    #[test]
    fn every_day_exists_and_every_block_points_to_a_real_task() {
        for date in ALL_DATES {
            let plan = get_plan(date).expect("plan exists");
            assert_eq!(plan.date, date);
            assert!(!plan.tasks.is_empty());
            let ids: Vec<&str> = plan.tasks.iter().map(|task| task.id.as_str()).collect();
            for block in &plan.blocks {
                assert!(!block.task_ids.is_empty());
                for id in &block.task_ids {
                    assert!(ids.contains(&id.as_str()), "missing task {id} on {date}");
                }
            }
        }
    }

    #[test]
    fn exam_days_have_alerts() {
        for date in [
            "2026-12-03",
            "2026-12-07",
            "2026-12-08",
            "2026-12-09",
            "2026-12-11",
        ] {
            assert!(get_plan(date).unwrap().exam_alert.is_some(), "{date}");
        }
        assert!(get_plan("2026-12-01").unwrap().exam_alert.is_none());
        assert!(get_plan("2026-12-10").unwrap().exam_alert.is_none());
    }

    #[test]
    fn dates_outside_the_window_have_no_plan() {
        assert!(get_plan("2026-11-30").is_none());
        assert!(get_plan("2026-12-12").is_none());
        assert!(get_plan(DEFAULT_DATE).is_some());
    }
}
