use crate::models::{Chapter, ChapterStatus, SyllabusSubject};

const DONE: ChapterStatus = ChapterStatus::Completed;
const PROGRESS: ChapterStatus = ChapterStatus::InProgress;
const TODO: ChapterStatus = ChapterStatus::Pending;

fn ch(id: &str, label: &str, status: ChapterStatus) -> Chapter {
    Chapter {
        id: id.to_string(),
        label: label.to_string(),
        status,
    }
}

fn subject(
    id: &str,
    name: &str,
    code: &str,
    paper: &str,
    chapters: Vec<Chapter>,
) -> SyllabusSubject {
    SyllabusSubject {
        id: id.to_string(),
        name: name.to_string(),
        code: code.to_string(),
        paper: paper.to_string(),
        chapters,
    }
}

pub fn subjects() -> Vec<SyllabusSubject> {
    vec![
        subject(
            "math-p1",
            "Mathematics",
            "9709",
            "Pure 1",
            vec![
                ch("math-p1-c1", "Chapter 1 — Quadratics", DONE),
                ch("math-p1-c2", "Chapter 2 — Functions", DONE),
                ch("math-p1-c3", "Chapter 3 — Coordinate Geometry", DONE),
                ch("math-p1-c4", "Chapter 4 — Circular Measure", DONE),
                ch("math-p1-c5", "Chapter 5 — Trigonometry", DONE),
                ch("math-p1-c6", "Chapter 6 — Series", DONE),
            ],
        ),
        subject(
            "math-p5",
            "Mathematics",
            "9709",
            "Paper 5",
            vec![
                ch("math-p5-data", "Data Representation", PROGRESS),
                ch("math-p5-permutations", "Permutations & Combinations", TODO),
                ch("math-p5-probability", "Probability", TODO),
                ch("math-p5-distributions", "Binomial & Normal Distributions", TODO),
            ],
        ),
        subject(
            "physics",
            "Physics",
            "9702",
            "Full Syllabus",
            vec![
                ch("physics-c1", "Chapter 1 — Physical Quantities & Units", DONE),
                ch("physics-c2", "Chapter 2 — Measurement Techniques", DONE),
                ch("physics-c3", "Chapter 3 — Kinematics", DONE),
                ch("physics-c4", "Chapter 4 — Dynamics", DONE),
                ch("physics-c5", "Chapter 5 — Forces", DONE),
                ch("physics-c6", "Chapter 6 — Work, Energy & Power", DONE),
                ch("physics-c7", "Chapter 7 — Momentum", DONE),
                ch("physics-c8", "Chapter 8 — Waves & Superposition", DONE),
                ch("physics-c9", "Chapter 9 — Electricity", TODO),
                ch("physics-c10", "Chapter 10 — D.C. Circuits", TODO),
            ],
        ),
        subject(
            "cs-p1",
            "Computer Science",
            "9618",
            "Paper 1",
            vec![
                ch("cs-p1-c1", "Chapter 1 — Information Representation", DONE),
                ch("cs-p1-c2", "Chapter 2 — Number Systems", DONE),
                ch("cs-p1-c3", "Chapter 3 — Computer Architecture", DONE),
                ch("cs-p1-c4", "Chapter 4 — Processor Instruction Set & Addressing", DONE),
                ch("cs-p1-c5", "Chapter 5 — Assembly Language & Low-Level Programming", DONE),
                ch("cs-p1-c6", "Chapter 6 — Data Representation", DONE),
                ch("cs-p1-c7", "Chapter 7 — Communication & Networking", DONE),
                ch("cs-p1-c8", "Chapter 8 — Databases", DONE),
            ],
        ),
        subject(
            "cs-p2",
            "Computer Science",
            "9618",
            "Paper 2",
            vec![
                ch("cs-p2-pseudocode", "Pseudocode & Algorithms", TODO),
                ch("cs-p2-trace", "Trace Tables", TODO),
                ch("cs-p2-arrays", "Arrays", TODO),
                ch("cs-p2-files", "File Handling", TODO),
            ],
        ),
    ]
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn initial_statuses_match_the_revision_plan() {
        let all = subjects();
        assert_eq!(all.len(), 5);

        let pure_one = all.iter().find(|subject| subject.id == "math-p1").unwrap();
        assert_eq!(pure_one.chapters.len(), 6);
        assert!(pure_one
            .chapters
            .iter()
            .all(|chapter| chapter.status == ChapterStatus::Completed));

        let physics = all.iter().find(|subject| subject.id == "physics").unwrap();
        assert_eq!(physics.chapters.len(), 10);
        assert_eq!(
            physics
                .chapters
                .iter()
                .filter(|chapter| chapter.status == ChapterStatus::Completed)
                .count(),
            8
        );

        let paper_two = all.iter().find(|subject| subject.id == "cs-p2").unwrap();
        assert!(paper_two
            .chapters
            .iter()
            .all(|chapter| chapter.status == ChapterStatus::Pending));
    }
}
