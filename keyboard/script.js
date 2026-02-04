let mouse = document.getElementById("mouse");
let key = document.getElementById("key");
let button = document.getElementById("button");
let buttonstate = document.getElementById("buttonstate");

document.addEventListener("keydown", function (event) {
    key.innerHTML = "Pressed key: <strong>" + event.key + "</strong>";
});

function clicked() {
    document.getElementById("button").textContent = "You click Za Button";
}

function hovered(){
    document.getElementById("button").textContent = "You hovered the button";
}

function resetText() {
    document.getElementById("button").textContent = "it works!👍";
}

document.addEventListener("mousemove", function (event) {
    mouse.textContent = "Mouse X:" + event.clientX + " | Mouse Y:" + event.clientY;
});
