/* ==========================================
   SEBA MATE 3.0
   Local-first Study Management System
   ========================================== */

const STORAGE_KEY = "seba_mate_3_data";

const DEFAULT_SUBJECTS = [
  { id: "english", name: "English", icon: "A", chapters: [] },
  { id: "maths", name: "General Mathematics", icon: "∑", chapters: [] },
  { id: "science", name: "General Science", icon: "⚗", chapters: [] },
  { id: "social", name: "Social Science", icon: "◎", chapters: [] },
  { id: "bengali", name: "Bengali MIL", icon: "অ", chapters: [] },
  { id: "computer", name: "Computer Science", icon: "⌘", chapters: [] }
];

function freshData() {
  return {
    subjects: JSON.parse(JSON.stringify(DEFAULT_SUBJECTS)),
    tasks: [],
    notes: [],
    focusSessions: [],
    theme: "dark"
  };
}

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return freshData();

    const data = JSON.parse(saved);
    const defaults = freshData();

    return {
      ...defaults,
      ...data,
      subjects: Array.isArray(data.subjects) ? data.subjects : defaults.subjects,
      tasks: Array.isArray(data.tasks) ? data.tasks : [],
      notes: Array.isArray(data.notes) ? data.notes : [],
      focusSessions: Array.isArray(data.focusSessions) ? data.focusSessions : []
    };
  } catch (error) {
    console.error("Could not load saved data:", error);
    return freshData();
  }
}

let appData = loadData();

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
  } catch (error) {
    showToast("Storage full. Export a backup or free browser space.");
    console.error(error);
  }
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

function formatDate(date) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

function todayISO() {
  const date = new Date();
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

/* ==========================================
   NAVIGATION
   ========================================== */

const pageNames = {
  dashboard: "Dashboard",
  subjects: "My Subjects",
  planner: "Study Planner",
  notes: "My Notes",
  focus: "Focus Timer",
  analytics: "My Progress",
  about: "About Developer",
  settings: "Settings"
};

function navigateTo(pageName) {
  if (!pageNames[pageName]) return;

  document.querySelectorAll(".page").forEach(page => {
    page.classList.toggle("active", page.id === `page-${pageName}`);
  });

  document.querySelectorAll("[data-page]").forEach(button => {
    button.classList.toggle("active", button.dataset.page === pageName);
  });

  document.getElementById("breadcrumb").textContent =
    `Workspace / ${pageNames[pageName]}`;

  window.scrollTo({ top: 0, behavior: "smooth" });

  if (pageName === "dashboard") renderDashboard();
  if (pageName === "subjects") renderSubjects();
  if (pageName === "planner") renderTasks();
  if (pageName === "notes") renderNotes();
  if (pageName === "focus") renderFocusStats();
  if (pageName === "analytics") renderAnalytics();
}

document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click", () => navigateTo(button.dataset.page));
});

document.querySelectorAll("[data-goto]").forEach(button => {
  button.addEventListener("click", () => navigateTo(button.dataset.goto));
});

/* ==========================================
   THEME
   ========================================== */

function applyTheme() {
  document.body.classList.toggle("light", appData.theme === "light");
  document.getElementById("themeToggle").textContent =
    appData.theme === "light" ? "☾" : "☼";
}

function toggleTheme() {
  appData.theme = appData.theme === "dark" ? "light" : "dark";
  saveData();
  applyTheme();
}

document.getElementById("themeToggle").addEventListener("click", toggleTheme);
document.getElementById("settingsTheme").addEventListener("click", toggleTheme);

/* ==========================================
   DATE
   ========================================== */

function updateDate() {
  const now = new Date();

  document.getElementById("todayLabel").textContent =
    now.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short"
    });

  document.getElementById("fullDate").textContent =
    now.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
}

/* ==========================================
   SUBJECTS
   ========================================== */

function getSubjectProgress(subject) {
  const total = subject.chapters.length;
  const completed = subject.chapters.filter(chapter => chapter.done).length;

  return {
    total,
    completed,
    percentage: total ? Math.round(completed / total * 100) : 0
  };
}

function getOverallProgress() {
  let total = 0;
  let completed = 0;

  appData.subjects.forEach(subject => {
    total += subject.chapters.length;
    completed += subject.chapters.filter(chapter => chapter.done).length;
  });

  return {
    total,
    completed,
    percentage: total ? Math.round(completed / total * 100) : 0
  };
}

function renderSubjects() {
  const grid = document.getElementById("subjectGrid");

  const allChapters = appData.subjects.reduce(
    (sum, subject) => sum + subject.chapters.length, 0
  );

  document.getElementById("subjectSummary").textContent =
    `${appData.subjects.length} subjects · ${allChapters} chapters added`;

  grid.innerHTML = appData.subjects.map(subject => {
    const progress = getSubjectProgress(subject);

    return `
      <article class="subject-card">
        <div class="subject-top">
          <div class="subject-symbol">${escapeHTML(subject.icon)}</div>
          <button class="text-button" data-add-chapter="${escapeHTML(subject.id)}">
            + Add Chapter
          </button>
        </div>

        <h3>${escapeHTML(subject.name)}</h3>
        <p>${progress.completed} of ${progress.total} chapters completed</p>

        <div class="progress-title">
          <span>Completion</span>
          <span>${progress.percentage}%</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${progress.percentage}%"></div>
        </div>

        <div class="chapter-list">
          ${
            subject.chapters.length
              ? subject.chapters.map(chapter => `
                <label class="chapter-row ${chapter.done ? "completed" : ""}">
                  <input
                    type="checkbox"
                    data-chapter="${escapeHTML(subject.id)}"
                    data-chapter-id="${escapeHTML(chapter.id)}"
                    ${chapter.done ? "checked" : ""}
                  >
                  <span>${escapeHTML(chapter.name)}</span>
                </label>
              `).join("")
              : `<div class="empty-state">No chapters added yet.</div>`
          }
        </div>
      </article>
    `;
  }).join("");

  grid.querySelectorAll("[data-add-chapter]").forEach(button => {
    button.addEventListener("click", () => {
      addChapter(button.dataset.addChapter);
    });
  });

  grid.querySelectorAll("[data-chapter]").forEach(input => {
    input.addEventListener("change", () => {
      toggleChapter(input.dataset.chapter, input.dataset.chapterId, input.checked);
    });
  });
}

function addChapter(subjectId) {
  const subject = appData.subjects.find(item => item.id === subjectId);
  if (!subject) return;

  const chapterName = prompt(`Enter a chapter name for ${subject.name}:`);
  if (!chapterName || !chapterName.trim()) return;

  subject.chapters.push({
    id: uid(),
    name: chapterName.trim(),
    done: false
  });

  saveData();
  renderSubjects();
  renderDashboard();
  renderAnalytics();
  showToast("Chapter added successfully.");
}

function toggleChapter(subjectId, chapterId, checked) {
  const subject = appData.subjects.find(item => item.id === subjectId);
  if (!subject) return;

  const chapter = subject.chapters.find(item => item.id === chapterId);
  if (!chapter) return;

  chapter.done = checked;

  saveData();
  renderSubjects();
  renderDashboard();
  renderAnalytics();

  showToast(checked ? "Chapter completed!" : "Chapter marked incomplete.");
}

/* ==========================================
   TASK PLANNER
   ========================================== */

document.getElementById("taskDate").value = todayISO();

document.getElementById("taskForm").addEventListener("submit", event => {
  event.preventDefault();

  const title = document.getElementById("taskTitle").value.trim();
  const subject = document.getElementById("taskSubject").value;
  const date = document.getElementById("taskDate").value;

  if (!title || !date) return;

  appData.tasks.push({
    id: uid(),
    title,
    subject,
    date,
    done: false,
    createdAt: new Date().toISOString()
  });

  saveData();
  event.target.reset();
  document.getElementById("taskDate").value = todayISO();

  renderTasks();
  renderDashboard();
  renderAnalytics();

  showToast("Study task added.");
});

function renderTasks() {
  const container = document.getElementById("allTasks");

  const tasks = [...appData.tasks].sort((a, b) =>
    a.date.localeCompare(b.date)
  );

  if (!tasks.length) {
    container.innerHTML = `<div class="empty-state">No tasks yet. Create your first study task above.</div>`;
    return;
  }

  container.innerHTML = tasks.map(task => `
    <div class="task-row ${task.done ? "done" : ""}">
      <input
        class="task-check"
        type="checkbox"
        data-task-check="${escapeHTML(task.id)}"
        ${task.done ? "checked" : ""}
        aria-label="Complete task"
      >
      <div class="task-text">
        <strong>${escapeHTML(task.title)}</strong>
        <small>${escapeHTML(task.subject || "General")} · ${formatDate(task.date)}</small>
      </div>
      <button class="delete-button" data-task-delete="${escapeHTML(task.id)}" aria-label="Delete task">×</button>
    </div>
  `).join("");

  container.querySelectorAll("[data-task-check]").forEach(input => {
    input.addEventListener("change", () => {
      const task = appData.tasks.find(item => item.id === input.dataset.taskCheck);
      if (!task) return;

      task.done = input.checked;
      saveData();
      renderTasks();
      renderDashboard();
      renderAnalytics();

      showToast(task.done ? "Task completed!" : "Task reopened.");
    });
  });

  container.querySelectorAll("[data-task-delete]").forEach(button => {
    button.addEventListener("click", () => {
      if (!confirm("Delete this study task?")) return;

      appData.tasks = appData.tasks.filter(
        item => item.id !== button.dataset.taskDelete
      );

      saveData();
      renderTasks();
      renderDashboard();
      renderAnalytics();
      showToast("Task deleted.");
    });
  });
}

/* ==========================================
   NOTES
   ========================================== */

document.getElementById("noteForm").addEventListener("submit", event => {
  event.preventDefault();

  const title = document.getElementById("noteTitle").value.trim();
  const subject = document.getElementById("noteSubject").value;
  const content = document.getElementById("noteContent").value.trim();

  if (!title || !content) return;

  appData.notes.unshift({
    id: uid(),
    title,
    subject,
    content,
    createdAt: new Date().toISOString()
  });

  saveData();
  event.target.reset();
  renderNotes();

  showToast("Note saved successfully.");
});

function renderNotes() {
  const container = document.getElementById("notesGrid");

  if (!appData.notes.length) {
    container.innerHTML = `<div class="panel empty-state">No notes saved yet. Create your first note above.</div>`;
    return;
  }

  container.innerHTML = appData.notes.map(note => `
    <article class="note-card">
      <h3>${escapeHTML(note.title)}</h3>
      <div class="note-meta">${escapeHTML(note.subject)} · ${formatDate(note.createdAt)}</div>
      <p>${escapeHTML(note.content)}</p>
      <button class="delete-button" data-note-delete="${escapeHTML(note.id)}">
        Delete note ×
      </button>
    </article>
  `).join("");

  container.querySelectorAll("[data-note-delete]").forEach(button => {
    button.addEventListener("click", () => {
      if (!confirm("Delete this note permanently?")) return;

      appData.notes = appData.notes.filter(
        note => note.id !== button.dataset.noteDelete
      );

      saveData();
      renderNotes();
      showToast("Note deleted.");
    });
  });
}

/* ==========================================
   FOCUS TIMER
   ========================================== */

let timerDuration = 25 * 60;
let timerRemaining = timerDuration;
let timerInterval = null;
let timerRunning = false;

function updateTimerDisplay() {
  const minutes = Math.floor(timerRemaining / 60);
  const seconds = timerRemaining % 60;

  document.getElementById("timerDisplay").textContent =
    `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  document.getElementById("timerStatus").textContent =
    timerRunning ? "FOCUS IN PROGRESS" : "READY TO FOCUS";
}

function startTimer() {
  if (timerRunning) {
    pauseTimer();
    return;
  }

  timerRunning = true;
  document.getElementById("startTimer").textContent = "Pause";
  updateTimerDisplay();

  timerInterval = setInterval(() => {
    timerRemaining--;

    updateTimerDisplay();

    if (timerRemaining <= 0) {
      completeFocusSession();
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  timerRunning = false;

  document.getElementById("startTimer").textContent = "Resume";
  updateTimerDisplay();
}

function resetTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  timerRunning = false;
  timerRemaining = timerDuration;

  document.getElementById("startTimer").textContent = "Start Focus";
  updateTimerDisplay();
}

function completeFocusSession() {
  clearInterval(timerInterval);
  timerInterval = null;
  timerRunning = false;

  appData.focusSessions.push({
    id: uid(),
    minutes: Math.round(timerDuration / 60),
    date: todayISO(),
    completedAt: new Date().toISOString()
  });

  saveData();

  timerRemaining = 0;
  updateTimerDisplay();
  document.getElementById("startTimer").textContent = "Start Focus";

  renderFocusStats();
  renderDashboard();
  renderAnalytics();

  showToast("Focus session completed. Great work!");
}

document.getElementById("startTimer").addEventListener("click", startTimer);
document.getElementById("resetTimer").addEventListener("click", resetTimer);

document.querySelectorAll("[data-minutes]").forEach(button => {
  button.addEventListener("click", () => {
    if (timerRunning) pauseTimer();

    document.querySelectorAll("[data-minutes]").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    timerDuration = Number(button.dataset.minutes) * 60;
    timerRemaining = timerDuration;

    document.getElementById("startTimer").textContent = "Start Focus";
    updateTimerDisplay();
  });
});

function renderFocusStats() {
  const sessions = appData.focusSessions;
  const totalMinutes = sessions.reduce((sum, item) => sum + item.minutes, 0);
  const todayMinutes = sessions
    .filter(item => item.date === todayISO())
    .reduce((sum, item) => sum + item.minutes, 0);

  document.getElementById("sessionCount").textContent = sessions.length;
  document.getElementById("sessionMinutes").textContent = totalMinutes;
  document.getElementById("todayMinutes").textContent = `${todayMinutes} min`;
}

/* ==========================================
   DASHBOARD
   ========================================== */

function renderDashboard() {
  const progress = getOverallProgress();

  document.getElementById("totalSubjects").textContent = appData.subjects.length;
  document.getElementById("completedChapters").textContent = progress.completed;

  document.getElementById("pendingTasks").textContent =
    appData.tasks.filter(task => !task.done).length;

  const totalFocus = appData.focusSessions.reduce(
    (sum, item) => sum + item.minutes, 0
  );

  document.getElementById("focusHours").textContent =
    `${Math.floor(totalFocus / 60)}h`;

  const subjectContainer = document.getElementById("dashboardSubjects");

  subjectContainer.innerHTML = appData.subjects.map(subject => {
    const item = getSubjectProgress(subject);

    return `
      <div class="progress-item">
        <div class="progress-title">
          <strong>${escapeHTML(subject.name)}</strong>
          <span>${item.completed}/${item.total} · ${item.percentage}%</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${item.percentage}%"></div>
        </div>
      </div>
    `;
  }).join("");

  const todayTasks = appData.tasks
    .filter(task => task.date === todayISO())
    .slice(0, 5);

  const taskContainer = document.getElementById("dashboardTasks");

  taskContainer.innerHTML = todayTasks.length
    ? todayTasks.map(task => `
      <div class="task-row ${task.done ? "done" : ""}">
        <input
          type="checkbox"
          class="task-check"
          data-dashboard-task="${escapeHTML(task.id)}"
          ${task.done ? "checked" : ""}
        >
        <div class="task-text">
          <strong>${escapeHTML(task.title)}</strong>
          <small>${escapeHTML(task.subject || "General")}</small>
        </div>
      </div>
    `).join("")
    : `<div class="empty-state">No tasks planned for today.</div>`;

  taskContainer.querySelectorAll("[data-dashboard-task]").forEach(input => {
    input.addEventListener("change", () => {
      const task = appData.tasks.find(item => item.id === input.dataset.dashboardTask);
      if (!task) return;

      task.done = input.checked;
      saveData();
      renderDashboard();
      renderTasks();
      renderAnalytics();
    });
  });
}

/* ==========================================
   ANALYTICS
   ========================================== */

function renderAnalytics() {
  const progress = getOverallProgress();
  const completedTasks = appData.tasks.filter(task => task.done).length;

  document.getElementById("analyticsProgress").textContent =
    `${progress.percentage}%`;

  document.getElementById("analyticsChapters").textContent =
    progress.completed;

  document.getElementById("analyticsTasks").textContent =
    completedTasks;

  document.getElementById("analyticsSessions").textContent =
    appData.focusSessions.length;

  document.getElementById("analyticsSubjects").innerHTML =
    appData.subjects.map(subject => {
      const item = getSubjectProgress(subject);

      return `
        <div class="progress-item">
          <div class="progress-title">
            <strong>${escapeHTML(subject.name)}</strong>
            <span>${item.completed} / ${item.total} · ${item.percentage}%</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${item.percentage}%"></div>
          </div>
        </div>
      `;
    }).join("");
}

/* ==========================================
   BACKUP AND RESTORE
   ========================================== */

document.getElementById("exportData").addEventListener("click", () => {
  const backup = {
    application: "SEBA Mate",
    version: "3.0",
    exportedAt: new Date().toISOString(),
    data: appData
  };

  const blob = new Blob(
    [JSON.stringify(backup, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `SEBA-Mate-Backup-${todayISO()}.json`;
  link.click();

  URL.revokeObjectURL(url);
  showToast("Backup downloaded.");
});

document.getElementById("importButton").addEventListener("click", () => {
  document.getElementById("importFile").click();
});

document.getElementById("importFile").addEventListener("change", async event => {
  const file = event.target.files[0];
  if (!file) return;

  try {
    const text = await file.text();
    const backup = JSON.parse(text);
    const imported = backup.data || backup;

    if (
      !Array.isArray(imported.subjects) ||
      !Array.isArray(imported.tasks) ||
      !Array.isArray(imported.notes) ||
      !Array.isArray(imported.focusSessions)
    ) {
      throw new Error("Invalid backup format");
    }

    if (!confirm("Restore this backup? Your current local data will be replaced.")) {
      event.target.value = "";
      return;
    }

    appData = {
      ...freshData(),
      ...imported
    };

    saveData();
    applyTheme();
    refreshAll();
    showToast("Backup restored successfully.");
  } catch (error) {
    alert("This backup file is invalid or damaged.");
    console.error(error);
  }

  event.target.value = "";
});

/* ==========================================
   RESET
   ========================================== */

document.getElementById("resetData").addEventListener("click", () => {
  const confirmed = confirm(
    "WARNING: This will permanently delete all your saved subjects, chapters, tasks, notes and focus records from this browser. Continue?"
  );

  if (!confirmed) return;

  clearInterval(timerInterval);
  timerInterval = null;
  timerRunning = false;

  appData = freshData();

  saveData();
  applyTheme();
  resetTimer();
  refreshAll();

  showToast("Your local study data has been reset.");
});

/* ==========================================
   REFRESH AND INITIALIZE
   ========================================== */

function refreshAll() {
  renderDashboard();
  renderSubjects();
  renderTasks();
  renderNotes();
  renderFocusStats();
  renderAnalytics();
}

function initializeApp() {
  updateDate();
  applyTheme();
  updateTimerDisplay();
  refreshAll();

  console.log("SEBA Mate 3.0 initialized successfully.");
}

initializeApp();
