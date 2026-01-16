/* =========================
   AR MENU – APP LOGIC
   ========================= */

/* ---------- Dish Data ---------- */
const dishes = [
  {
    name: "Chicken Briyani",
    price: "₹320",
    image: "assets/chicken-briyani.png",
  },
  {
    name: "Butter Chicken",
    price: "₹180",
    image: "assets/butter-chicken.png",
  },
  {
    name: "Rice Butter Chicken",
    price: "₹250",
    image: "assets/rice-butter-chicken.png",
  },
];

/* ---------- DOM References ---------- */
const carouselRoot = document.querySelector("#carousel-root");
const dishInfo = document.querySelector("#dish-info");
const dishName = document.querySelector("#dish-name");
const dishPrice = document.querySelector("#dish-price");
const closeBtn = document.querySelector("#close-info");

/* ---------- State ---------- */
let currentIndex = 0;
let dishPlanes = [];

/* ---------- Create Dish Planes ---------- */
function createDishPlanes() {
  dishes.forEach((dish, index) => {
    const plane = document.createElement("a-plane");

    plane.setAttribute("src", dish.image);
    plane.setAttribute("width", 0.6);
    plane.setAttribute("height", 0.6);
    plane.setAttribute("transparent", true);
    plane.setAttribute("class", "dish-plane");

    /* Tap interaction */
    plane.addEventListener("click", () => {
      showDishInfo(dish);
    });

    carouselRoot.appendChild(plane);
    dishPlanes.push(plane);
  });

  updateCarousel();
}

/* ---------- Update Carousel Positions ---------- */
function updateCarousel() {
  dishPlanes.forEach((plane, index) => {
    const offset = index - currentIndex;

    /* Position */
    plane.setAttribute("position", {
      x: offset * 0.7,
      y: 0,
      z: offset === 0 ? 0 : -0.4,
    });

    /* Scale */
    plane.setAttribute(
      "scale",
      offset === 0 ? "1.2 1.2 1.2" : "0.85 0.85 0.85"
    );

    /* Opacity */
    plane.setAttribute("material", {
      opacity: offset === 0 ? 1 : 0.6,
    });
  });
}

/* ---------- Swipe Handling ---------- */
let startX = 0;

window.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
});

window.addEventListener("touchend", (e) => {
  const endX = e.changedTouches[0].clientX;
  const diff = endX - startX;

  if (Math.abs(diff) < 40) return;

  if (diff < 0 && currentIndex < dishes.length - 1) {
    currentIndex++;
  } else if (diff > 0 && currentIndex > 0) {
    currentIndex--;
  }

  updateCarousel();
});

/* ---------- Dish Info Overlay ---------- */
function showDishInfo(dish) {
  dishName.textContent = dish.name;
  dishPrice.textContent = dish.price;
  dishInfo.classList.remove("hidden");
}

closeBtn.addEventListener("click", () => {
  dishInfo.classList.add("hidden");
});

/* ---------- Init on Target Found ---------- */
const scene = document.querySelector("a-scene");

scene.addEventListener("loaded", () => {
  createDishPlanes();
});
