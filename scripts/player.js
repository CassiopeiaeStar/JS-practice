"use strict";

let playerAnimations = {
    idle: {
        frames: 5,
        y: 0,
        speed: 300,
        loop: true,
        interrupt: true
    },
    walk: {
        frames: 7,
        y: 1,
        speed: 90,
        loop: true,
        interrupt: true
    },
    attack: {
        frames: 5,
        y: 2,
        speed: 100,
        loop: false,
        interrupt: true
    },
    hit: {
        frames: 3,
        y: 5,
        speed: 50,
        loop: false,
        interrupt: false
    },
    death: {
        frames: 3,
        y: 6,
        speed: 50,
        loop: false,
        interrupt: false
    }
}

let player = {
    element: document.querySelector(".player"),
    health_bar: document.createElement('div'),
    hp: 100,
    maxHp: 100,

    heal() {
        this.hp += this.maxHp / 2;
        if (this.hp > this.maxHp)
            this.hp = this.maxHp;

        player.health_bar.style.width = `${player.hp * 135 / player.maxHp}px`;
    },

    //animations
    currentAnimation: "attack",
    currentFrame: 0,
    timer: 0,
    setAnimation(name) {
        let animation = playerAnimations[this.currentAnimation];

        if (this.currentAnimation !== name && this.currentAnimation !== "death") {
            if (!animation.interrupt && this.currentFrame < animation.frames && name !== "death") {
                return;
            }

            this.currentAnimation = name;
            this.currentFrame = 0;
            clearInterval(this.timer);
            let p = this;

            this.timer = setInterval(function () { p.updateAnimation() }, playerAnimations[this.currentAnimation].speed);
        }
    },
    updateAnimation() {
        let animation = playerAnimations[this.currentAnimation];

        if (this.currentFrame > animation.frames) {
            if (animation.loop) {
                this.currentFrame = 0;
            }
            else if (this.hp > 0){
                this.setAnimation("idle");
            }
            else {
                clearInterval(this.timer);
                return;
            }
        }

        this.element.style.backgroundPosition = `${-130 + (-400 * this.currentFrame)}px ${-125 + (-400 * animation.y)}px`;
        this.currentFrame += 1;
    }
}

player.health_bar.classList.add("health_bar", "player_health");
player.health_bar.style.left = `calc(50% - 75px)`;
player.health_bar.style.top = `calc(70% + 65px)`;
player.setAnimation("idle");

if(localStorage.getItem("playerHp") !== null){
    player.hp -= localStorage.getItem("playerHp");
    player.health_bar.style.width = `${player.hp * 135 / player.maxHp}px`;
}

function levelChange(data) {
    player.setAnimation("walk");
    player.health_bar.remove();
    if (!player.element.classList.contains("active")) {
        player.element.classList.add("active");
    }

    setTimeout(function () {
        player.setAnimation("idle");
        document.body.append(player.health_bar);
    }, data.levelChangeTimer);
}
function takeDamage(damage) {
    if (player.hp > 0) {
        player.hp -= damage;

        if (player.hp <= 0) {
            player.hp = 0;
            player.setAnimation('death');
            deathObserver.broadcast();
        }
        else {
            player.setAnimation('hit');
        }
        player.health_bar.style.width = `${player.hp * 135 / player.maxHp}px`;

        localStorage.setItem("playerHp", (player.maxHp - player.hp));
    }
}
function reset() {
    player.currentAnimation = "attack";
    player.setAnimation("idle");
    player.hp = 100;
    player.maxHp = 100;
    player.element.style.top = "calc(50% - 75px)";
    player.element.style.left = "calc(50% - 75px)";
    player.element.classList.remove("active");
    player.health_bar.remove();
    player.health_bar.style.width = `${player.hp * 135 / player.maxHp}px`;
    localStorage.setItem("playerHp", 0);
}

endGameObserver.subscribe(reset);
healObserver.subscribe(function () { player.heal() });
startObserver.subscribe(levelChange);
attackObserver.subscribe(function () { player.setAnimation("attack") });
targetsAttackObserver.subscribe(takeDamage);
