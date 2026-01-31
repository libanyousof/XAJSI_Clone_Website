const aboutUsDropdown = document.querySelector(".first_dropdown");
const activitiesDropdown = document.querySelector(".second_dropdown");
const simadClubsDropdown = document.querySelector(".third_dropdown");

// const dr1 = document.querySelector(".dr1");
const dr2 = document.querySelector(".dr2");
const dr3 = document.querySelector(".dr3");
const dropdownMenu = document.getElementById("dropdownMenu");

// const active = document.querySelector(".active");
// const hidden = document.querySelector(".hidden");

const nav = document.querySelector(".btn");

// aboutUsDropdown.addEventListener("on-click", () => {
//   dr1.classList.add("active");
//   dr1.classList.remove("hidden");
// });

// nav.addEventListener("click", hideActive);

function showActive() {
  dr1.classList.add("active");
  dr1.classList.remove("hidden");
}

aboutUsDropdown.addEventListener("mouseover", function () {
  dropdownMenu.classList.toggle("show");
});

document.querySelector(".container").addEventListener("mouseover", () => {
  dropdownMenu.classList.toggle();
});
