const glass = document.querySelector(".magnifying-glass");
const desk = document.querySelector(".desk");
const candies = document.querySelectorAll(".object");
const stage = document.querySelector(".stage");

window.addEventListener("mousemove", (event) => {
  const rect = desk.getBoundingClientRect();
  const x = event.clientX - rect.left - 4;
  const y = event.clientY - rect.top - 4;

  glass.style.left = x - 50 + "px";
  glass.style.top = y - 50 + "px";

  let active = null;

  for (const candy of candies) {
    const centerX = candy.offsetLeft + 40;
    const centerY = candy.offsetTop + 40;
    const near = Math.abs(x - centerX) < 40 && Math.abs(y - centerY) < 40;
    candy.classList.toggle("big", near);
    if (near) active = candy.id;
  }

  for (const candy of candies) {
    stage.classList.toggle("open-" + candy.id, candy.id === active);
  }
});