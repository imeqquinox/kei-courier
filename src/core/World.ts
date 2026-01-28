import Truck from "../entities/Truck";
import SceneManager from "./SceneManager";

export default class World {
    private sceneManager: SceneManager;
    public truck: Truck;

    constructor(sceneManager: SceneManager) {
        this.sceneManager = sceneManager;
        this.truck = new Truck(sceneManager);
    }
}