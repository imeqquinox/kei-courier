import Input from "../components/Input";
import Movement from "../components/Movement";
import SceneManager from "./SceneManager"
import World from "./World";

export default class Game {
    private sceneManager: SceneManager;
    private world: World;
    private input: Input;
    private movement: Movement;
    
    constructor() {
        this.sceneManager = new SceneManager();
        this.world = new World(this.sceneManager);
        this.input = new Input();
        this.movement = new Movement(
            this.world.truck,
            this.input
        );
    }

    public update(dt: number) {
        this.movement.update(dt);
        this.sceneManager.render();
    }
}