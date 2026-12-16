let marketElemet = document.getElementById("market");

function buyStuff(data){
    if(data.target.classList.contains("heal") && data.coins >= 10){
        changeStatsObserver.broadcast({stat: "heal_potion", count: 1});
        changeStatsObserver.broadcast({stat: "coins", count: -10});
    }
    else if(data.target.classList.contains("increase_damage") && data.coins >= 35){
        changeStatsObserver.broadcast({stat: "damage", count: 3});
        changeStatsObserver.broadcast({stat: "coins", count: -35});
    }
}
buyStuffObserver.subscribe(buyStuff);
function setVisible(data){
    if(data.levelType === "market"){
        setTimeout(function () { marketElemet.style.visibility = "visible" }, data.levelChangeTimer);
    }
    else{
        marketElemet.style.visibility = "hidden";
    }
}
startObserver.subscribe(setVisible);
