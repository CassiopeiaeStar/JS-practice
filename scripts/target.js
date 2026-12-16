let targetAnimations = {
    idle: {
        frames: 5,
        y: 0,
        speed: 300,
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
        y: 4,
        speed: 50,
        loop: false,
        interrupt: false
    },
    death: {
        frames: 3,
        y: 5,
        speed: 100,
        loop: false,
        interrupt: false
    }
}

let targets = [];
let timerAttack;
function Target(x, y) {
    this.element = document.createElement('div');
    this.element.classList.add("target", "entity");
    this.element.style.left = `calc(50% - ${x}px)`;
    this.element.style.top = `${y}px`;

    this.health_bar = document.createElement('div');
    this.health_bar.classList.add("health_bar", "target_health");
    this.health_bar.style.left = `calc(50% - ${x}px)`;
    this.health_bar.style.top = `calc(${y}px + 130px)`;

    document.body.append(this.element);
    document.body.append(this.health_bar);

    this.hp = 100;

    this.takeDamage = function (data) {
        if(this.hp <= 0 || data.target !== this.element){
            return;
        }

        if (this.hp - data.damage <= 0) {
            this.hp = 0;
            this.element.onclick = null;
            this.setAnimation("death");
            killTarget();
            changeStatsObserver.broadcast({stat: "coins", count: 3});
        }
        else {
            this.setAnimation("hit");
            this.hp -= data.damage;
        }

        this.health_bar.style.width = `${this.hp * 135 / 100}px`;
        attackSoundObserver.broadcast();
    }
    attackObserver.subscribe((damage) => {this.takeDamage(damage)});

    this.remove = function () {
        this.element.remove();
        this.health_bar.remove();
    }

    //animations
    this.currentAnimation = "attack";
    this.currentFrame = 0;
    this.timer = 0;

    this.setAnimation = function (name) {
        let animation = targetAnimations[this.currentAnimation];

        if (this.currentAnimation !== name && this.currentAnimation !== "death") {
            if (!animation.interrupt && this.currentFrame < animation.frames && name !== "death") {
                return;
            }

            this.currentAnimation = name;
            this.currentFrame = 0;

            clearInterval(this.timer);
            let target = this;
            this.timer = setInterval(function () { target.updateAnimation() }, targetAnimations[this.currentAnimation].speed);
        }
    }
    this.updateAnimation = function () {
        let animation = targetAnimations[this.currentAnimation];

        if (this.currentFrame > animation.frames) {
            if (animation.loop) {
                this.currentFrame = 0;
            }
            else if (this.hp > 0) {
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

function clearTargets() {
    while (targets.length !== 0) {
        targets[targets.length - 1].remove();
        targets.pop();
    }
}
function addTarget(data) {
    clearTargets();

    if (data.levelType === "fight") {
        setTimeout(function () {
            for (let i = 0; i < data.difficult; i += 1) {
                let x = i % 2 === 0 ? -100 + (Math.random() * 101 - 100) : 100 + Math.random() * 101;
                let y = 100 + (i * 80);

                let target = new Target(x, y);
                target.setAnimation("idle");
                targets.push(target);
            }
            timerAttack = setInterval(attackPlayer, 3000);
        }, data.levelChangeTimer);
    }
}
function attackPlayer() {
    targetsAttackObserver.broadcast(targets.length * 2);

    for (let i = 0; i < targets.length; i += 1) {
        targets[i].setAnimation("attack");
    }
    attackSoundObserver.broadcast();
}
function killTarget() {
    let countAlive = 0;
    for (let i = 0; i < targets.length; i += 1) {
        if (targets[i].hp > 0) {
            countAlive += 1;
        }
    }

    if (countAlive === 0) {
        clearInterval(timerAttack);

        levelEnd.broadcast();
    }
}

deathObserver.subscribe(clearTargets);
startObserver.subscribe(addTarget);
endGameObserver.subscribe(clearTargets);


