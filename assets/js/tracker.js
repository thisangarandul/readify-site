const form = document.getElementById("tracker-form");
const scoreText = document.getElementById("score-text");
const daysLeft = document.getElementById("days-left");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const total = +document.getElementById("total-pages").value;
  const read = +document.getElementById("pages-read").value;
  const speed = +document.getElementById("speed").value;

  const percent = Math.min((read / total) * 100, 100);
  const days = Math.ceil((total - read) / speed);

  scoreText.textContent = percent.toFixed(0) + "%";
  daysLeft.textContent = "Finish in " + days + " day(s)";

  localStorage.setItem("readingProgress", percent);
});
