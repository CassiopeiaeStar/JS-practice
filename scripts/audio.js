let battleMusic = new Audio("./audio/Battle Theme I (loop).ogg");
battleMusic.volume = 0.08;
battleMusic.loop = true;

let menuMusic = new Audio("./audio/Lively City.ogg");
menuMusic.volume = 0.08;
menuMusic.loop = true;

function battleMusicOn(data) {
    if (data.levelType === "fight") {
        setTimeout(function () {
            if (!menuMusic.paused) {
                menuMusic.pause();
                menuMusic.currentTime = 0;
            }

            battleMusic.play();
        }, data.levelChangeTimer);
    }
}
function menuMusicOn() {
    if (!battleMusic.paused) {
        let timer = setInterval(function () {
            if (battleMusic.volume < 0.01) {
                battleMusic.pause();
                battleMusic.currentTime = 0;
                battleMusic.volume = 0.08;
                
                menuMusic.play();
                clearInterval(timer);
            }
            else{
                battleMusic.volume -= 0.005;        
            }
        }, 100);
    }
}
function attackSound(){
    let attackAudio = new Audio("./audio/sword-sound-260274.mp3");

    attackAudio.volume = 0.3;
    attackAudio.play();
}

targetsAttackObserver.subscribe(attackSound);
attackObserver.subscribe(attackSound);
startObserver.subscribe(battleMusicOn);
levelEnd.subscribe(menuMusicOn);
endGameObserver.subscribe(menuMusicOn);
