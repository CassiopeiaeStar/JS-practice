let marketElemet = document.getElementById("market");

function clickOnStuff(event){
    let product = event.target;

    buyStuffObserver.broadcast(product.classList);
}
function setVisible(visibility){
    if(visibility === 0){
        setTimeout(function () { marketElemet.style.visibility = "visible" }, levelChangeTimer);
    }
    else{
        marketElemet.style.visibility = "hidden";
    }
}
startObserver.subscribe(setVisible);
marketElemet.addEventListener("click", clickOnStuff);