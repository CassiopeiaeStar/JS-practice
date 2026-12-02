let player = {
    element: document.querySelector(".player"),
    hp: 100,
    maxHp: 100,

    //animations
    currentAnimation: "",
    currentFrame: 0,
    timer: 0,
    animations: {
        idle: {
            frames: 5,
            y: 0,
            speed: 300,
            loop: true
        },
        walk: {
            frames: 7,
            y: 1,
            speed: 90,
            loop: true
        },
        attack: {
            frames: 5,
            y: 2,
            speed: 100,
            loop: false
        },
        hit: {
            frames: 3,
            y: 5,
            speed: 50,
            loop: false
        }
    },
    setAnimation(name) {
        if (this.currentAnimation !== name) {
            this.currentAnimation = name;
            this.currentFrame = 0;
            clearInterval(this.timer);
            let p = this;

            this.timer = setInterval(function(){p.updateAnimation()}, this.animations[this.currentAnimation].speed);
        }
    },
    updateAnimation() {
        let animation = this.animations[this.currentAnimation];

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

player.setAnimation("idle");

function levelChange(){
    player.setAnimation("walk");
    if(!player.element.classList.contains("active")){
        document.querySelector(".player").classList.add("active");
    }
    
    setTimeout(function(){
        player.setAnimation("idle");
    }, levelChangeTimer);
}

startObserver.subscribe(levelChange);
attackObserver.subscribe(function(){player.setAnimation("attack")});
