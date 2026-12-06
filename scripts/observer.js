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

let startObserver = new Observer();
let marketLevelObserver = new Observer();
let endGameObserver = new Observer();
let deathObserver = new Observer();

let attackSoundObserver = new Observer();
let healObserver = new Observer();
let attackObserver = new Observer();
let targetsAttackObserver = new Observer();
let levelEnd = new Observer();
let buyStuffObserver = new Observer();
