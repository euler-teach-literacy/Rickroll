//move teh flexbox
const movingBox = document.getElementById("moving");

movingBox.style.position = "static";
const a = document.createElement("div");
const b = movingBox.getBoundingClientRect();
a.className = "flex-item";
a.style.visibility = "hidden";
movingBox.parentNode.insertBefore(a, movingBox);
movingBox.style.position = "fixed";
movingBox.style.left = b.left + "px";
movingBox.style.top = b.top + "px";

function randomspot() {
    mx = window.innerWidth - movingBox.offsetWidth;
    my = window.innerHeight - movingBox.offsetHeight;
    randx = Math.random() * mx;
    randy = Math.random() * my;
    movingBox.style.left = randx + "px";
    movingBox.style.top = randy + "px";
    
};
movingBox.addEventListener("mouseenter", randomspot); //hover
movingBox.addEventListener("mousedown", randomspot); //click
//it can still stay the same pos
//always detect box instead of eventlistener?
