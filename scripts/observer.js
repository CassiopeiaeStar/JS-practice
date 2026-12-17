function Observer(){
    this.subscribers = [];

    this.subscribe = function(callback){
        this.subscribers.push(callback);
    };

    this.unsubscribe = function(subscribers){
        this.subscribers = this.subscribers.filter(function(obs){
            return obs !== subscribers;
        });
    };

    this.broadcast = function(data){
        this.subscribers.forEach(function(callback) {
            callback(data);
        });
    };
    
}

let startObserver = new Observer(); //levelType, difficult, levelChangeTimer
let endGameObserver = new Observer();
let deathObserver = new Observer();

let attackSoundObserver = new Observer();
let healObserver = new Observer();
let attackObserver = new Observer(); //damage, event.target
let targetsAttackObserver = new Observer();
let changeStatsObserver = new Observer(); //stat, count
let levelEnd = new Observer();
let buyStuffObserver = new Observer(); //coins, event.target
