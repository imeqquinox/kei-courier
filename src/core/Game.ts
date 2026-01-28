import SceneManager from "./SceneManager"
import World from "./World";

export default class Game {
    private sceneManager: SceneManager;
    private world: World;
    
    constructor() {
        this.sceneManager = new SceneManager();
        this.world = new World(this.sceneManager);
    }

    public update() {
        this.sceneManager.render();
    }
}