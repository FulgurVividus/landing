//! ELEMENTS SELECTION

const navBtns = document.querySelector(".nav__btns");
const tabs = document.querySelectorAll(".nav--button__btn");
const tabsContent = document.querySelectorAll(".tab-content");

const sliderWrapper = document.querySelector(".div__projects__slider__wrapper");
const sliderItems = document.querySelectorAll(".div__projects__slide__item");
const prevButton = document.querySelector(".button__projects__prev");
const nextButton = document.querySelector(".button__projects__next");

const footerYear = document.querySelector(".footer--span__year");
footerYear.textContent = new Date().getFullYear();

const tab1Btn = document.querySelector(".button__tab-01");
const tab2Btn = document.querySelector(".button__tab-02");
const tab3Btn = document.querySelector(".button__tab-03");
const footerBtn = document.querySelector(".div--button__footer");

const modal = document.querySelector(".modal");
const closeModalBtn = document.querySelector(".button__close__modal");
const overlay = document.querySelector(".overlay");

const burgerMenu = document.querySelector(".nav--div__burger");
const navigationList = document.querySelector(".nav--ul");
let clickedBurgerMenu = false;

const itemsPerView = 1;
const itemWidth = 510;
const totalItems = sliderItems.length;
let currentIndex = 0;

let isModalOpen = false;

//! TABS FUNCTIONALITY (SUPPLIERS SECTION)

navBtns.addEventListener("click", function (e) {
  const clicked = e.target.closest(".nav--button__btn");

  if (!clicked) return;

  tabs.forEach((tab) => tab.classList.remove("btn-active"));
  clicked.classList.add("btn-active");

  tabsContent.forEach((content) => content.classList.remove("tab-active"));
  document
    .querySelector(`.div__tab-0${clicked.dataset.tab}`)
    .classList.add("tab-active");
});

//! SLIDER (KEY PROJECTS SECTION)

function updateSlider() {
  sliderWrapper.style.transform = `translateX(-${currentIndex * itemWidth}px)`;
}

nextButton.addEventListener("click", function () {
  if (currentIndex < totalItems - itemsPerView) {
    currentIndex++;
    updateSlider();
  }
});

prevButton.addEventListener("click", function () {
  if (currentIndex > 0) {
    currentIndex--;
    updateSlider();
  }
});

updateSlider();

//! MODAL WINDOW (FOOTER & SUPPLIERS SECTIONS)

function openModal() {
  isModalOpen = true;

  if (isModalOpen) {
    modal.classList.remove("hidden");
    overlay.classList.remove("hidden");
  }
}

function closeModal() {
  isModalOpen = false;

  if (isModalOpen === false) {
    modal.classList.add("hidden");
    overlay.classList.add("hidden");
  }
}

footerBtn.addEventListener("click", openModal);
tab1Btn.addEventListener("click", openModal);
tab2Btn.addEventListener("click", openModal);
tab3Btn.addEventListener("click", openModal);

closeModalBtn.addEventListener("click", closeModal);
overlay.addEventListener("click", closeModal);

document.addEventListener("keyup", function (e) {
  if (e.key === "Escape" && !modal.classList.contains("hidden")) {
    closeModal();
  }
});

//! BURGER MENU

function handleClickBurgerMenu() {
  clickedBurgerMenu = !clickedBurgerMenu;

  if (clickedBurgerMenu) {
    navigationList.style.opacity = "1";
    navigationList.style.height = "max-content";
    navigationList.style.backgroundColor = "white";
    burgerMenu.innerHTML = `<i class="fa-solid fa-xmark" style="color: black; font-size: 25px"></i>`;
  } else {
    navigationList.style.opacity = "0";
    navigationList.style.height = "0";
    navigationList.style.backgroundColor = "none";
    burgerMenu.innerHTML = `none`;
    burgerMenu.innerHTML = `<img src="./img/nav-burger-menu.png" alt="Меню">`;
  }
}

burgerMenu.addEventListener("click", handleClickBurgerMenu);
