const starterHabits = [
  { id: "water", name: "Drink a glass of water", icon: "💧", color: "#eaf2f4" },
  { id: "stretch", name: "Take a mindful stretch", icon: "🌿", color: "#edf3e8" },
  { id: "outside", name: "Get a little fresh air", icon: "☀️", color: "#f8f0df" },
  { id: "gratitude", name: "Write down one good thing", icon: "✍️", color: "#f3edf4" },
];

const storageKey = "daylight-habits-v1";
const habitList = document.querySelector("#habit-list");
const habitForm = document.querySelector("#add-habit-form");
const habitInput = document.querySelector("#habit-input");
const progressFill = document.querySelector("#progress-fill");
const progressCount = document.querySelector("#progress-count");
const progressTrack = document.querySelector("#progress-track");
const progressMessage = document.querySelector("#progress-message");

function getTodayKey() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved && Array.isArray(saved.habits) && saved.date === getTodayKey()) {
      return saved;
    }
  } catch (error) {
    console.warn("Could not load saved habits.", error);
  }

  return {
    date: getTodayKey(),
    habits: starterHabits.map((habit) => ({ ...habit, completed: false })),
  };
}

let state = loadState();

function saveState() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch (error) {
    console.warn("Could not save your habits.", error);
  }
}

function updateProgress() {
  const total = state.habits.length;
  const completed = state.habits.filter((habit) => habit.completed).length;
  const percent = total === 0 ? 0 : (completed / total) * 100;

  progressCount.textContent = `${completed} / ${total}`;
  progressFill.style.width = `${percent}%`;
  progressTrack.setAttribute("aria-valuemax", String(total));
  progressTrack.setAttribute("aria-valuenow", String(completed));

  if (total > 0 && completed === total) {
    progressMessage.textContent = "You did it! Take a moment to feel good.";
  } else if (completed > 0) {
    progressMessage.textContent = "Look at you go. Keep your own pace.";
  } else {
    progressMessage.textContent = "Every little thing counts.";
  }
}

function renderHabits() {
  habitList.replaceChildren();

  state.habits.forEach((habit) => {
    const item = document.createElement("li");
    item.className = `habit-item${habit.completed ? " is-complete" : ""}`;

    const icon = document.createElement("span");
    icon.className = "habit-icon";
    icon.style.setProperty("--icon-bg", habit.color || "#eff4ed");
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = habit.icon || "✦";

    const name = document.createElement("span");
    name.className = "habit-name";
    name.textContent = habit.name;

    const check = document.createElement("button");
    check.className = "habit-check";
    check.type = "button";
    check.setAttribute("aria-label", `${habit.completed ? "Mark incomplete" : "Complete"}: ${habit.name}`);
    check.setAttribute("aria-pressed", String(habit.completed));
    check.textContent = habit.completed ? "✓" : "";
    check.addEventListener("click", () => {
      habit.completed = !habit.completed;
      saveState();
      renderHabits();
    });

    item.append(icon, name, check);
    habitList.append(item);
  });

  updateProgress();
}

habitForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = habitInput.value.trim();
  if (!name) return;

  state.habits.push({
    id: `habit-${Date.now()}`,
    name,
    icon: "✦",
    color: "#f3edf4",
    completed: false,
  });
  saveState();
  renderHabits();
  habitForm.reset();
  habitInput.focus();
});

document.querySelector("#today-date").textContent = new Intl.DateTimeFormat(undefined, {
  weekday: "long",
  month: "long",
  day: "numeric",
}).format(new Date());

renderHabits();
