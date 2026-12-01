use crate::models::Exam;

/// Exam start times are local time. Adjust these constants if your papers
/// start at a different hour and the countdown will follow automatically.
pub fn all() -> Vec<Exam> {
    vec![
        Exam {
            id: "physics-p2".to_string(),
            label: "Physics P2".to_string(),
            subject: "Physics".to_string(),
            starts_at: "2026-12-03T09:00:00".to_string(),
        },
        Exam {
            id: "math-p1-cs-p1".to_string(),
            label: "Math P1 & CS P1".to_string(),
            subject: "Mathematics / Computer Science".to_string(),
            starts_at: "2026-12-07T09:00:00".to_string(),
        },
        Exam {
            id: "math-p5".to_string(),
            label: "Math P5".to_string(),
            subject: "Mathematics".to_string(),
            starts_at: "2026-12-08T09:00:00".to_string(),
        },
        Exam {
            id: "cs-p2".to_string(),
            label: "CS P2".to_string(),
            subject: "Computer Science".to_string(),
            starts_at: "2026-12-09T09:00:00".to_string(),
        },
        Exam {
            id: "physics-p1".to_string(),
            label: "Physics P1".to_string(),
            subject: "Physics".to_string(),
            starts_at: "2026-12-11T09:00:00".to_string(),
        },
    ]
}
