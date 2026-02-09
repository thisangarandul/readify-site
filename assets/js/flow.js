/* NAV MENU */
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("show-menu");
});

/* AUDIO */
let currentAudio = null;

function playSound(sound) {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }

  currentAudio = new Audio(`assets/audio/${sound}.mp3`);
  currentAudio.loop = true;
  currentAudio.play();
}

function stopSound() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }
}

/* COMPLETED BOOKS */
const list = document.getElementById("bookList");
const stored = JSON.parse(localStorage.getItem("completedBooks")) || [];

stored.forEach(book => {
  const li = document.createElement("li");
  li.textContent = book;
  list.appendChild(li);
});

document.getElementById("addBook").addEventListener("click", () => {
  const input = document.getElementById("bookInput");
  const value = input.value.trim();
  if (!value) return;

  const li = document.createElement("li");
  li.textContent = value;
  list.appendChild(li);

  stored.push(value);
  localStorage.setItem("completedBooks", JSON.stringify(stored));
  input.value = "";
});
