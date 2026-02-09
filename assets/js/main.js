const quotes = [
  { text: "Reading is dreaming with open eyes.", author: "Unknown" },
  { text: "A room without books is like a body without a soul.", author: "Cicero" },
  { text: "So many books, so little time.", author: "Frank Zappa" }
];

let index = 0;

setInterval(() => {
  document.getElementById("quote-text").textContent = `"${quotes[index].text}"`;
  document.getElementById("quote-author").textContent = `– ${quotes[index].author}`;
  index = (index + 1) % quotes.length;
}, 4000);

const authors = [
  { name: "J.K. Rowling", bio: "Author of the Harry Potter series." },
  { name: "George Orwell", bio: "Known for 1984 and Animal Farm." },
  { name: "Jane Austen", bio: "Classic English novelist." }
];

const today = new Date().getDate();
const author = authors[today % authors.length];

document.getElementById("author-name").textContent = author.name;
document.getElementById("author-bio").textContent = author.bio;

const swiper = new Swiper(".book-swiper", {
  effect: "coverflow",
  grabCursor: true,
  centeredSlides: true,
  slidesPerView: "auto",
  loop: true,
  loopAdditionalSlides: 3,   // 🔥 prevents visible reset
  spaceBetween: 40,          // 🔥 smoother circular flow

  coverflowEffect: {
    rotate: 0,
    stretch: 0,
    depth: 300,
    modifier: 1,
    slideShadows: false,
  },

  autoplay: {
    delay: 2200,
    disableOnInteraction: false,
  },

  speed: 900,
});
