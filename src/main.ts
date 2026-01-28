import Game from './core/Game';
import './ui/index.css';

class Main {
    private game: Game;
    private lastTime = 0;

    constructor() {
        this.game = new Game();
        this.animate = this.animate.bind(this);
        
        requestAnimationFrame(this.animate);
    }

    animate(time: number) {
        const deltaTime = (time - this.lastTime) / 1000;
        this.lastTime = time;

        this.game.update(deltaTime);

        requestAnimationFrame(this.animate); 
    }
}

new Main();