const games = [
  {
    id: 1,
    title: "PUBG",
    price: "₹999",
    image: "pubg.avif"
  },
  {
    id: 2,
    title: "Call of Duty",
    price: "₹1499",
    image: "codim.jpg"
  },
  {
    id: 3,
    title: "GTA V",
    price: "₹1299",
    image: "https://wallpapercave.com/wp/wp1809645.jpg"
  },
  {
    id: 4,
    title: "Forza Horizon 5",
    price: "₹1999",
    image: "FRZW.avif"
  },
  {
    id: 5,
    title: "Tekken 7",
    price: "₹999",
    image: "tekken7.jpeg"
  }
];

const grid = document.querySelector(".grid");
const modal = document.querySelector(".modal");
const modalBox = document.querySelector(".modal-box");

games.forEach(game => {
  grid.innerHTML += `
    <div class="game-card" onclick="openModal(${game.id})">
      <img src="${game.image}">
      <div class="game-info">
        <h3>${game.title}</h3>
        <div class="price">${game.price}</div>
        <button class="btn">Play Now</button>
      </div>
    </div>
  `;
});

function openModal(id) {
  const game = games.find(g => g.id === id);
  modalBox.innerHTML = `
    <h2>${game.title}</h2>
    <img src="${game.image}" style="width:100%;border-radius:12px;margin:1rem 0">
    <p>${game.price}</p>
    <button class="btn">Purchase</button>
  `;
  modal.classList.add("active");
}

modal?.addEventListener("click", e => {
  if (e.target === modal) modal.classList.remove("active");
});

document.querySelector(".hamburger")?.addEventListener("click", () => {
  document.querySelector(".nav-links").classList.toggle("active");
});
