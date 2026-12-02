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
function Target(x, y) {
    this.element = document.createElement('div');
    this.element.classList.add("target", "entity");
    this.element.style.left = `calc(50% - ${x}px)`;
    this.element.style.top = `${y}px`;

    document.body.append(this.element);

    this.hp = 100;

    this.takeDamage = function () {
        this.hp -= 2;
        this.setAnimation("hit");

        if (this.hp <= 0) {
            return false;
        }
        else {
            return true;
        }
    }
    this.element.addEventListener("click", () => {
        this.takeDamage();
    });

    this.remove = function () {
        this.element.remove();
    }

    //animations
    this.currentAnimation = "idle";
    this.currentFrame = 0;
    this.timer = 0;

    this.setAnimation = function (name) {
        let animation = targetAnimations[this.currentAnimation];

        if (this.currentAnimation !== name) {
            if (!animation.interrupt && this.currentFrame < animation.frames){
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
            else {
                this.setAnimation("idle");
            }
        }

        this.element.style.backgroundPosition = `${-130 + (-400 * this.currentFrame)}px ${-125 + (-400 * animation.y)}px`;
        this.currentFrame += 1;
    }
}

function addTarget(count) {
    for (let i = 0; i < count; i += 1) {
        let x = i % 2 === 0 ? -100 + (Math.random() * 101 - 100) : 100 + Math.random() * 101;
        let y = 100 + (i * 80);

        let target = new Target(x, y);
        targets.push(target);
    }
}

