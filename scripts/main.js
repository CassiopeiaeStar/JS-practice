"use strict";

let start_btn = document.getElementById("start_btn");
let r = document.getElementById("r");

let started = false;
let levelEnded = false;
let playerDeath = false;
let level = 1;
const levelChangeTimer = 7000;

let difficult = 3;
let damage = 10;
let coins = 0;
let health_potion = 1;

function startLevel() {
    if (!started) {
        start_btn.style.animation = "disapear 5s forwards";
        document.getElementById("start_logo").style.animation = "disapear 5s forwards";
        document.getElementById("start_text").style.animation = "disapear 1s forwards";
        document.getElementById("stats").style.visibility = "visible";
        document.body.addEventListener("keydown", KeyPressed);
        started = true;

        if(localStorage.getItem("level") !== null){
            level = Number(localStorage.getItem("level"));
        }
        if(localStorage.getItem("coins") !== null){
            coins = Number(localStorage.getItem("coins"));
        }
        if(localStorage.getItem("damage") !== null){
            damage = Number(localStorage.getItem("damage"));
        }
        if(localStorage.getItem("heal_potion") !== null){
            health_potion = Number(localStorage.getItem("heal_potion"));
        }

        updateStats();
    }

    if (level === 8) {
        setTimeout(function () { r.style.visibility = "visible"; }, levelChangeTimer);
        r.onclick = function () {
            if (coins >= 50) {
                document.getElementById("start_logo").innerHTML = "You successfully bought some new RAM and returned home.";
            }
            else {
                document.getElementById("start_logo").innerHTML = "Even after prices dropped, you still didn't have enough money, but then you were awarded a medal for destroying orcs, so you sold it.";
            }
            document.getElementById("start_logo").style.animation = "appear 5s forwards";
            levelEnded = true;
        }
        startObserver.broadcast({ levelType: "end", difficult: difficult, levelChangeTimer: levelChangeTimer });
    }
    else if (level % 4 === 0) {
        levelEnded = true;
        startObserver.broadcast({ levelType: "market", difficult: difficult, levelChangeTimer: levelChangeTimer });
    }
    else {
        startObserver.broadcast({ levelType: "fight", difficult: difficult, levelChangeTimer: levelChangeTimer });
    }

    level += 1;
    document.body.style.animation = `background_move ${levelChangeTimer}ms linear`;
    setTimeout(function () { document.body.style.animation = null }, levelChangeTimer);
}
levelEnd.subscribe(function () { 
    levelEnded = true; 
    localStorage.setItem("level", level);
});
start_btn.addEventListener("click", startLevel);
deathObserver.subscribe(function () { playerDeath = true; });

function updateStats() {
    let stats = document.getElementById("stats");

    stats.children[0].textContent = `${coins} coins`;
    stats.children[1].textContent = `${health_potion} heal potion`;
    stats.children[2].textContent = `${damage} damage`;
}
function changeStats(data) {
    switch (data.stat) {
        case "coins":
            coins += data.count;
            localStorage.setItem(data.stat, coins);
            break;
        case "damage":
            damage += data.count;
            localStorage.setItem(data.stat, damage);
            break;
        case "heal_potion":
            health_potion += data.count;
            localStorage.setItem(data.stat, health_potion);
            break;
    }

    updateStats();
}
changeStatsObserver.subscribe(changeStats);

function KeyPressed(event) {
    switch (event.code) {
        case "KeyW":
            if (levelEnded && level === 9) {
                levelEnded = false;
                endGame();
            }
            else if (levelEnded) {
                levelEnded = false;
                startLevel();
            }
            else if (playerDeath) {
                playerDeath = false;
                endGame();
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
function playerClick(event) {
    if (event.target.classList.contains("target")) {
        attackObserver.broadcast({ damage: damage, target: event.target });
    }
    else if (event.target.classList.contains("product")) {
        buyStuffObserver.broadcast({coins: coins, target: event.target});
    }
}
document.body.addEventListener("click", playerClick);

function endGame() {
    start_btn.style.animation = "appear 3s forwards";
    document.getElementById("start_logo").style.animation = "appear 3s forwards";
    document.getElementById("start_logo").textContent = "Orc slayer";
    document.getElementById("start_text").style.animation = "appear 3s forwards";
    document.getElementById("stats").style.visibility = "hidden";
    document.body.removeEventListener("keydown", KeyPressed);
    started = false;

    health_potion = 1;
    level = 1;
    localStorage.setItem("level", 1);
    localStorage.setItem("health_potion", 1);
    updateStats();

    r.style.visibility = "hidden";
    endGameObserver.broadcast();
}
