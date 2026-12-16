let marketElemet = document.getElementById("market");

function clickOnStuff(event){
    let product = event.target;

    buyStuffObserver.broadcast(product.classList);
}
function setVisible(data){
    if(data.levelType === "market"){
        setTimeout(function () { marketElemet.style.visibility = "visible" }, data.levelChangeTimer);
    }
    else{
        marketElemet.style.visibility = "hidden";
    }
}
startObserver.subscribe(setVisible);
marketElemet.addEventListener("click", clickOnStuff);