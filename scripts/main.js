"use strict";

let start_btn = document.getElementById("start_btn");
let started = false;
const levelChangeTimer = 7000;

let damage = 10;

function startLevel() {
    if (!started) {
        start_btn.setAttribute("style", "animation: disapear 5s forwards");
        document.getElementById("start_logo").setAttribute("style", "animation: disapear 5s forwards");
        document.getElementById("start_text").setAttribute("style", "animation: disapear 1s forwards");   
    }

    document.body.style.animation = `background_move ${levelChangeTimer}ms linear`;
    startObserver.broadcast(3);
}

function attack(target){
    target.hp -= damage;
}

attackObserver.subscribe(attack);
start_btn.addEventListener("click", startLevel);