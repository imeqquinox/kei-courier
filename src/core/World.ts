import Truck from "../entities/Truck";
import SceneManager from "./SceneManager";

export default class World {
    private sceneManager: SceneManager;
    private truck: Truck;

    constructor(sceneManager: SceneManager) {
        this.sceneManager = sceneManager;
        this.truck = new Truck(sceneManager);
    }
}