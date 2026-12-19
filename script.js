// 1. grab the glass from the page
const glass = document.querySelector('.magnifying-glass');
const desk = document.querySelector(".desk");
const candies = document.querySelectorAll(".object");
const mousePos = { x:0, y:0 };
const stage = document.querySelector(".stage");



window.addEventListener('mousemove',(event)=>{

    const rect = desk.getBoundingClientRect();

    mousePos.x = event.clientX - rect.left - 4;
    mousePos.y = event.clientY - rect.top - 4;

    glass.style.left = (mousePos.x - 50) + "px";
    glass.style.top = (mousePos.y - 50) + "px";


for (const candy of candies) {
    const  candyCenterX = candy.offsetLeft + 40;
    const candyCenterY = candy.offsetTop + 40;

    const distX = Math.abs(mousePos.x - candyCenterX);
    const distY = Math.abs(mousePos.y - candyCenterY);

    stage.className = "stage";
    
    if (distX < 40 && distY < 40) {
        candy.classList.add("big");
        stage.classList.add("open-" + candy.id);
    } else {
        candy.classList.remove("big");
    }
}
});