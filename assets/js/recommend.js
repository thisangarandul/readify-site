const books = [
  { title: "Harry Potter", genre: "Fantasy", length: "Long" },
  { title: "1984", genre: "Fiction", length: "Medium" },
  { title: "Dune", genre: "Sci-Fi", length: "Long" },
  { title: "Animal Farm", genre: "Fiction", length: "Short" }
];

document.getElementById("recommendBtn").addEventListener("click", () => {
  const genre = document.getElementById("genre").value;
  const length = document.getElementById("length").value;

  const filtered = books.filter(
    b => b.genre === genre && b.length === length
  );

  if (filtered.length === 0) {
    document.getElementById("result").textContent = "No match found.";
    return;
  }

  const book = filtered[Math.floor(Math.random() * filtered.length)];
  document.getElementById("result").textContent = `Recommended: ${book.title}`;

  localStorage.setItem("lastRecommendation", book.title);
});
