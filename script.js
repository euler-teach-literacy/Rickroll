const movingbox = document.getElementById("moving")
movingbox.addEventListener("mouseenter", ()=> {
    const maxX = window.innerWidth - movingbox.offsetWidth - 10;
    const maxY = window.innerHeight - movingBox.offsetHeight;
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    movingbox.style.left = randomX + "px";
    movingbox.style.top = randomY + "px"
});