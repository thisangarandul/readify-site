// ================= BOOK DATA =================
const books = [
  {
    title: "Harry Potter",
    author: "J.K. Rowling",
    genre: "Fantasy",
    image: "assets/img/book2.jpg",
    synopsis: "A young wizard discovers his magical destiny.",
    sequels: ["Chamber of Secrets", "Prisoner of Azkaban"],
    ratings: [
      { name: "Anna", score: "5/5" },
      { name: "John", score: "4/5" }
    ]
  },
  {
    title: "1984",
    author: "George Orwell",
    genre: "Dystopian",
    image: "assets/img/book6.jpg",
    synopsis: "A chilling vision of a totalitarian future.",
    sequels: [],
    ratings: [
      { name: "Sara", score: "5/5" },
      { name: "Mike", score: "4/5" }
    ]
  },
  {
    title: "Pride and Prejudice",
    author: "Jane Austen",
    genre: "Classic",
    image: "assets/img/book7.jpg",
    synopsis: "A timeless romance and social commentary.",
    sequels: [],
    ratings: [
      { name: "Emma", score: "5/5" },
      { name: "Liam", score: "4/5" }
    ]
  },
  {
    title: "Solo Leveling",
    author: "Chugong",
    genre: "Fantasy",
    image: "assets/img/book1.jpg",
    synopsis: "A weak hunter gains extraordinary powers and rises to become the strongest.",
    sequels: [],
    ratings: [
        { name: "Alex", score: "5/5" },
        { name: "Nina", score: "4/5" }
    ]
  },
  {
    title: "Demon Slayer",
    author: "Koyoharu Gotouge",
    genre: "Action",
    image: "assets/img/book5.jpg",
    synopsis: "A boy becomes a demon slayer to save his sister and avenge his family.",
    sequels: ["Mugen Train", "Entertainment District Arc"],
    ratings: [
        { name: "Ryan", score: "5/5" },
        { name: "Sora", score: "4/5" }
    ]
  },
  {
    title: "Naruto",
    author: "Masashi Kishimoto",
    genre: "Adventure",
    image: "assets/img/book3.jpg",
    synopsis: "A young ninja strives to become the strongest and earn recognition.",
    sequels: ["Naruto Shippuden", "Boruto"],
    ratings: [
        { name: "Leo", score: "5/5" },
        { name: "Ava", score: "4/5" }
    ]
  },
  {
    title: "The Trials of Apollo",
    author: "Rick Riordan",
    genre: "Fantasy",
    image: "assets/img/book4.jpg",
    synopsis: "Apollo is turned mortal and must survive the modern world while restoring his godhood.",
    sequels: ["The Dark Prophecy", "The Burning Maze"],
    ratings: [
        { name: "Maya", score: "5/5" },
        { name: "Noah", score: "4/5" }
    ]
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    genre: "Self-help",
    image: "assets/img/book8.png",
    synopsis: "Practical strategies to build good habits and break bad ones.",
    sequels: [],
    ratings: [
        { name: "Chris", score: "5/5" },
        { name: "Lina", score: "5/5" }
    ]
  },
  {
    title: "The Alchemist",
    author: "Paulo Coelho",
    genre: "Fiction",
    image: "assets/img/book9.jpg",
    synopsis: "A shepherd travels in search of treasure and discovers his destiny.",
    sequels: [],
    ratings: [
        { name: "Ella", score: "5/5" },
        { name: "Tom", score: "4/5" }
    ]
  },
  {
    title: "Attack on Titan",
    author: "Hajime Isayama",
    genre: "Action",
    image: "assets/img/book10.jpg",
    synopsis: "Humanity fights for survival against gigantic humanoid creatures.",
    sequels: ["The Final Season"],
    ratings: [
        { name: "Ben", score: "5/5" },
        { name: "Zoe", score: "4/5" }
    ]
  },
  {
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    genre: "Finance",
    image: "assets/img/book11.jpg",
    synopsis: "Lessons on money, wealth-building, and financial independence.",
    sequels: [],
    ratings: [
        { name: "Kevin", score: "4/5" },
        { name: "Sophia", score: "5/5" }
    ]
  }
 
];

// ================= ELEMENTS =================
const grid = document.getElementById("book-grid");
const searchInput = document.getElementById("search-input");
const genreFilter = document.getElementById("genre-filter");
const modal = document.getElementById("book-modal");

// ================= RENDER BOOKS =================
function renderBooks(list) {
  grid.innerHTML = "";

  list.forEach((book, index) => {
    const card = document.createElement("div");
    card.className = "book__card";

    card.innerHTML = `
      <img src="${book.image}" alt="${book.title} cover" class="book__img">
      <h3>${book.title}</h3>
      <p>${book.author}</p>
      <small>${book.genre}</small>
    `;


    card.addEventListener("click", () => openModal(index));
    grid.appendChild(card);
  });
    const selectedGenre = localStorage.getItem("selectedGenre");

    let filteredBooks = books;

    if (selectedGenre) {
    filteredBooks = books.filter(book => book.genre === selectedGenre);
    localStorage.removeItem("selectedGenre");
    }

    // Render filteredBooks instead of books

}

// ================= FILTER =================
function filterBooks() {
  const search = searchInput.value.toLowerCase();
  const genre = genreFilter.value;

  const filtered = books.filter((b) => {
    const matchesSearch =
      b.title.toLowerCase().includes(search) ||
      b.author.toLowerCase().includes(search);

    const matchesGenre = genre === "all" || b.genre === genre;

    return matchesSearch && matchesGenre;
  });

  renderBooks(filtered);
}

searchInput.addEventListener("input", filterBooks);
genreFilter.addEventListener("change", filterBooks);

// ================= MODAL =================
function openModal(index) {
  const book = books[index];

  document.getElementById("modal-title").textContent = book.title;
  document.getElementById("modal-author").textContent = book.author;
  document.getElementById("modal-synopsis").textContent = book.synopsis;

  const sequelList = document.getElementById("modal-sequels");
  sequelList.innerHTML = "";
  book.sequels.forEach((s) => {
    const li = document.createElement("li");
    li.textContent = s;
    sequelList.appendChild(li);
  });

  const ratingsBody = document.getElementById("modal-ratings");
  ratingsBody.innerHTML = "";
  book.ratings.forEach((r) => {
    ratingsBody.innerHTML += `<tr><td>${r.name}</td><td>${r.score}</td></tr>`;
  });

  modal.style.display = "flex";
}

// Close modal
document.getElementById("close-modal").addEventListener("click", () => {
  modal.style.display = "none";
});

// ================= NAV TOGGLE =================
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("show-menu");
});

// ================= INIT =================
renderBooks(books);
