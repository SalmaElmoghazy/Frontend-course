// Data
const profile = {
  name: "Salma Elmoghazy",
  goal: "Become a front-end developer",
};

const courses = [
  { title: "HTML and CSS", hours: 12 },
  { title: "JavaScript Basics", hours: 20 },
  { title: "Git and GitHub", hours: 6 },
  { title: "TypeScript", hours: 15 },
  { title: "React", hours: 25 },
];

// Elements Selection
const titleElement = document.querySelector("#title");
const goalElement = document.querySelector("#goal");
const focusBtn = document.querySelector("#focus-btn");
const counterElement = document.querySelector("#counter");
const courseListElement = document.querySelector("#course-list");

// Apply profile data to tab title, heading, and goal line
document.title = `${profile.name} - Course Tracker`;
titleElement.textContent = profile.name;
goalElement.textContent = `Goal: ${profile.goal}`;

// Update completed courses counter
function updateCounter() {
  const completedCount = courseListElement.querySelectorAll("li.done").length;
  counterElement.textContent = `${completedCount} of ${courses.length} completed`;
}

// Render course list items from the courses array
courses.forEach((course) => {
  const li = document.createElement("li");
  li.textContent = `${course.title} - ${course.hours} hours`;

  li.addEventListener("click", () => {
    li.classList.toggle("done");
    updateCounter();
  });

  courseListElement.appendChild(li);
});

updateCounter();

// Focus mode toggle with localStorage persistence
const FOCUS_KEY = "courseTrackerFocusMode";

function setFocusMode(enabled) {
  document.body.classList.toggle("focus", enabled);
  focusBtn.textContent = enabled ? "Exit focus mode" : "Focus mode";
}

const savedFocusMode = localStorage.getItem(FOCUS_KEY) === "true";
setFocusMode(savedFocusMode);

focusBtn.addEventListener("click", () => {
  const isFocus = !document.body.classList.contains("focus");
  setFocusMode(isFocus);
  localStorage.setItem(FOCUS_KEY, String(isFocus));
});
