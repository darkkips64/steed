mod exams;
mod models;
mod schedule;
mod storage;
mod syllabus;

use models::{AppState, ChapterStatus, DayPlan, Exam, SyllabusSubject};
use std::collections::HashMap;
use std::sync::Mutex;
use tauri::{AppHandle, Manager, State};

#[tauri::command]
fn get_todays_plan(date: String, state: State<'_, Mutex<AppState>>) -> Result<DayPlan, String> {
    let (mut plan, fallback) = match schedule::get_plan(&date) {
        Some(plan) => (plan, false),
        None => (
            schedule::get_plan(schedule::DEFAULT_DATE).expect("default plan must exist"),
            true,
        ),
    };
    plan.is_preview_fallback = fallback;

    let guard = state.lock().map_err(|error| error.to_string())?;
    for task in &mut plan.tasks {
        task.completed = guard.task_completions.get(&task.id).copied().unwrap_or(false);
    }
    Ok(plan)
}

#[tauri::command]
fn toggle_task_completion(
    task_id: String,
    app: AppHandle,
    state: State<'_, Mutex<AppState>>,
) -> Result<bool, String> {
    let mut guard = state.lock().map_err(|error| error.to_string())?;
    let next = !guard.task_completions.get(&task_id).copied().unwrap_or(false);
    guard.task_completions.insert(task_id, next);
    storage::save(&app, &guard)?;
    Ok(next)
}

#[tauri::command]
fn get_syllabus_progress(state: State<'_, Mutex<AppState>>) -> Result<Vec<SyllabusSubject>, String> {
    let guard = state.lock().map_err(|error| error.to_string())?;
    Ok(syllabus::subjects()
        .into_iter()
        .map(|mut subject| {
            for chapter in &mut subject.chapters {
                if let Some(status) = guard.chapter_status.get(&chapter.id) {
                    chapter.status = status.clone();
                }
            }
            subject
        })
        .collect())
}

#[tauri::command]
fn update_chapter_status(
    chapter_id: String,
    status: String,
    app: AppHandle,
    state: State<'_, Mutex<AppState>>,
) -> Result<(), String> {
    let parsed = match status.as_str() {
        "pending" => ChapterStatus::Pending,
        "in_progress" => ChapterStatus::InProgress,
        "completed" => ChapterStatus::Completed,
        other => return Err(format!("Unknown chapter status: {other}")),
    };
    let mut guard = state.lock().map_err(|error| error.to_string())?;
    guard.chapter_status.insert(chapter_id, parsed);
    storage::save(&app, &guard)?;
    Ok(())
}

#[tauri::command]
fn get_notes(state: State<'_, Mutex<AppState>>) -> Result<HashMap<String, String>, String> {
    let guard = state.lock().map_err(|error| error.to_string())?;
    Ok(guard.notes.clone())
}

#[tauri::command]
fn save_note(
    date: String,
    note: String,
    app: AppHandle,
    state: State<'_, Mutex<AppState>>,
) -> Result<(), String> {
    let mut guard = state.lock().map_err(|error| error.to_string())?;
    if note.trim().is_empty() {
        guard.notes.remove(&date);
    } else {
        guard.notes.insert(date, note);
    }
    storage::save(&app, &guard)?;
    Ok(())
}

#[tauri::command]
fn get_exam_schedule() -> Vec<Exam> {
    exams::all()
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            let state = storage::load(app.handle());
            app.manage(Mutex::new(state));
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            get_todays_plan,
            toggle_task_completion,
            get_syllabus_progress,
            update_chapter_status,
            get_notes,
            save_note,
            get_exam_schedule,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
