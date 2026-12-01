let start_btn = document.getElementById("start_btn");
let startObserver = new Observer();

function start(){
    start_btn.setAttribute("style", "animation: disapear 5s forwards");
    document.getElementById("start_logo").setAttribute("style", "animation: disapear 5s forwards");
    document.body.setAttribute("style", "animation: background_move 7s");

    startObserver.broadcast();
}

start_btn.addEventListener("click", start);