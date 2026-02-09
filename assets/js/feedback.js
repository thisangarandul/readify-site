document.getElementById("feedbackForm").addEventListener("submit", e => {
  e.preventDefault();

  const feedback = {
    name: name.value,
    email: email.value,
    message: message.value
  };

  localStorage.setItem("feedback", JSON.stringify(feedback));
  document.getElementById("feedbackMsg").textContent = "Thank you for your feedback!";
  e.target.reset();
});

// FAQ Accordion
document.querySelector(".faq").addEventListener("click", () => {
  const ans = document.querySelector(".faq-answer");
  ans.style.display = ans.style.display === "block" ? "none" : "block";
});
