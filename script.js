const glass = document.querySelector(".magnifying-glass");
const stage = document.querySelector(".stage");
const candies = document.querySelectorAll(".object");
const drawerSound = new Audio("drawer.mp3");


let x = 0;
let y = 0;
drawerSound.volume = 0.4;

document.onkeydown = function (event) {
    if (!event.key.includes("Arrow")) return;
    if (event.key === "ArrowUp") y -= 10;
    if (event.key === "ArrowDown") y += 10;
    if (event.key === "ArrowLeft") x -= 10;
    if (event.key === "ArrowRight") x += 10;
    if (x < 0) x = 0;
    if (x > 600) x = 600;
    if (y < 0) y = 0;
    if (y > 300) y = 300;
    glass.style.left = x - 10 + "px";
    glass.style.top = y - 10 + "px";
    stage.className = "stage";
    for (const candy of candies) {
        if (x === candy.offsetLeft && y === candy.offsetTop) {
            candy.classList.add("big");
            const drawerClass = "open-" + candy.id;
            if (!stage.classList.contains(drawerClass)) {
                drawerSound.currentTime = 0;
                drawerSound.play();
            }
            stage.classList.add(drawerClass);
        } else {
            candy.classList.remove("big");
        }
    }
};