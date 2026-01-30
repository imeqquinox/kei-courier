import CameraController from "../systems/CameraController";
import Input from "../systems/Input";
import SceneManager from "./SceneManager"
import World from "./World";

export default class Game {
    private sceneManager: SceneManager;
    private cameraController: CameraController;
    private world: World;
    private input: Input;

    public async init() {
        this.sceneManager = new SceneManager();
        this.input = new Input();
        this.world = new World(this.sceneManager, this.input);
        
        await this.world.init();

        this.cameraController = new CameraController(
            this.sceneManager.getCamera(),
            this.world.truck!
        );
    }

    public update(deltaTime: number) {
        this.world.update(deltaTime);
        this.cameraController?.update(deltaTime);
        this.sceneManager.render();
    }
}