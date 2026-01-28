import Game from './core/Game';
import './ui/index.css';

class Main {
    private game: Game;

    constructor() {
        this.game = new Game();
        this.animate = this.animate.bind(this);
        this.animate();
    }

    animate() {
        requestAnimationFrame(this.animate); 

        this.game.update();
    }
}

new Main();