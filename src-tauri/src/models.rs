use serde::{Deserialize, Serialize};
use std::collections::HashMap;

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum BlockKind {
    Primary,
    Secondary,
    Morning,
    Afternoon,
    Evening,
    Daytime,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Task {
    pub id: String,
    pub title: String,
    pub detail: String,
    #[serde(default)]
    pub duration_min: Option<u32>,
    #[serde(default)]
    pub completed: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct TaskBlock {
    pub id: String,
    pub label: String,
    pub kind: BlockKind,
    pub task_ids: Vec<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ExamAlert {
    pub subject: String,
    pub paper: String,
    pub note: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct DayPlan {
    pub date: String,
    pub title: String,
    #[serde(default)]
    pub exam_alert: Option<ExamAlert>,
    pub blocks: Vec<TaskBlock>,
    pub tasks: Vec<Task>,
    #[serde(default)]
    pub is_preview_fallback: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Exam {
    pub id: String,
    pub label: String,
    pub subject: String,
    pub starts_at: String,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Default)]
#[serde(rename_all = "snake_case")]
pub enum ChapterStatus {
    #[default]
    Pending,
    InProgress,
    Completed,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Chapter {
    pub id: String,
    pub label: String,
    #[serde(default)]
    pub status: ChapterStatus,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SyllabusSubject {
    pub id: String,
    pub name: String,
    pub code: String,
    pub paper: String,
    pub chapters: Vec<Chapter>,
}

#[derive(Debug, Clone, Serialize, Deserialize, Default)]
pub struct AppState {
    #[serde(default)]
    pub task_completions: HashMap<String, bool>,
    #[serde(default)]
    pub chapter_status: HashMap<String, ChapterStatus>,
    #[serde(default)]
    pub notes: HashMap<String, String>,
}
