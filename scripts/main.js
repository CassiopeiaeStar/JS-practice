"use strict";

let start_btn = document.getElementById("start_btn");
let started = false;
let levelEnded = false;
let market = 0;
const levelChangeTimer = 7000;

let dificult = 3;
let damage = 10;
let coins = 0;
let health_potion = 1;

function startLevel() {
    if (!started) {
        start_btn.setAttribute("style", "animation: disapear 5s forwards");
        document.getElementById("start_logo").setAttribute("style", "animation: disapear 5s forwards");
        document.getElementById("start_text").setAttribute("style", "animation: disapear 1s forwards");
        document.getElementById("stats").style.visibility = "visible";
        document.body.addEventListener("keydown", KeyPressed);
        started = true;
    }
    if (market === 3) {
        debugger;
        market = 0;
        levelEnded = true;
        startObserver.broadcast(0);
    }
    else{
        startObserver.broadcast(dificult);
        market += 1;
    }

    document.body.style.animation = `background_move ${levelChangeTimer}ms linear`;
    setTimeout(function () { document.body.style.animation = null }, levelChangeTimer);
}
levelEnd.subscribe(function () { levelEnded = true; });
start_btn.addEventListener("click", startLevel);

function updateStats() {
    let stats = document.getElementById("stats");

    stats.children[0].textContent = `${coins} coins`;
    stats.children[1].textContent = `${health_potion} heal potion`;
    stats.children[2].textContent = `${damage} damage`;
}

function KeyPressed(event) {
    switch (event.code) {
        case "KeyW":
            if (levelEnded) {
                levelEnded = false;
                startLevel();
            }
            break;
        case "KeyH":
            if (health_potion >= 1) {
                health_potion -= 1;
                healObserver.broadcast();
                updateStats();
            }
            break;
    }
}
function buyStuff(stuff) {
    debugger;
    if (stuff.contains("heal")) {
        if (coins >= 10) {
            health_potion += 1;
            coins -= 10;
        }
    }
    else if (stuff.contains("increase_damage")) {
        if (coins >= 35) {
            damage += 3;
            coins -= 35;
        }
    }
    updateStats();
}
buyStuffObserver.subscribe(buyStuff);

function attack(target) {
    target.hp -= damage;
    if (target.hp <= 0) {
        coins += 3;
        updateStats();
    }
}
attackObserver.subscribe(attack);

