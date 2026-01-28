import { BoxGeometry, Mesh, MeshBasicMaterial } from "three";
import type SceneManager from "../core/SceneManager";

export default class Truck {
    private geometry: BoxGeometry;
    private material: MeshBasicMaterial;
    private mesh: Mesh;

    constructor(sceneManager: SceneManager) {
        this.geometry = new BoxGeometry(1, 1, 1);
        this.material = new MeshBasicMaterial({ color: 0x00ff00 });
        this.mesh = new Mesh(this.geometry, this.material);

        sceneManager.addMesh(this.mesh);
    }

    public getMesh() {
        return this.mesh;
    }
}