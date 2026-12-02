let start_btn = document.getElementById("start_btn");
let startObserver = new Observer();
let started = false;
const levelChangeTimer = 7000

function startLevel() {
    if (!started) {
        start_btn.setAttribute("style", "animation: disapear 5s forwards");
        document.getElementById("start_logo").setAttribute("style", "animation: disapear 5s forwards");

        startObserver.broadcast();
    }
    document.body.setAttribute("style", `animation: background_move ${levelChangeTimer}ms linear`);
    
}

start_btn.addEventListener("click", startLevel);