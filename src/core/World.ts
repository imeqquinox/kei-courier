import { Mesh, MeshStandardMaterial, PlaneGeometry } from "three";
import Truck from "../entities/Truck";
import SceneManager from "./SceneManager";
import AssetLoader from "./AssetLoader";
import type Input from "../systems/Input";
import type Entity from "../entities/Entity";

export default class World {
    private sceneManager: SceneManager;
    private input: Input;
    private entities: Entity[] = [];

    public truck: Truck | null = null;

    constructor(sceneManager: SceneManager, input: Input) {
        this.sceneManager = sceneManager;
        this.input = input;
    }

    public async init() {
        await this.loadEnvironment();
        await this.loadTruck();
    }

    private async loadEnvironment() {
        const groundGeometry = new PlaneGeometry(50, 50);
        const groundMaterial = new MeshStandardMaterial({ 
            color: 0x6B8E23,
            roughness: 0.8 
        });
        const ground = new Mesh(groundGeometry, groundMaterial);
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = true;
        
        this.sceneManager.addMesh(ground);
    }

    private async loadTruck() {
        const truckModel = await AssetLoader.loadGLTF("/assets/truck.glb");
        
        truckModel.scale.setScalar(0.01);
        truckModel.position.set(0, 0.5, 0);
        truckModel.castShadow = true;
        truckModel.receiveShadow = true;

        this.truck = new Truck(truckModel, this.input);
        this.entities.push(this.truck);
        this.sceneManager.addMesh(truckModel);  
    }

    public update(deltaTime: number) {
        for (const entity of this.entities) {
            entity.update(deltaTime);
        }
    }
}