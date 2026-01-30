import { Vector3, type PerspectiveCamera } from "three";
import type Truck from "../entities/Truck";

export default class CameraController {
    private camera: PerspectiveCamera;
    private truck: Truck;
    private offset = new Vector3(0, 5, 10);
    private lookAhead = 2;

    constructor(camera: PerspectiveCamera, truck: Truck) {
        this.camera = camera; 
        this.truck = truck;
    }

    update(deltaTime: number) {
        const targetPosition = this.truck.position.clone();
        targetPosition.y += this.offset.y;
        
        const behind = new Vector3(0, 0, this.offset.z);
        behind.applyEuler(this.truck.rotation);
        targetPosition.add(behind);

        this.camera.position.lerp(targetPosition, 5 * deltaTime);

        const lookTarget = this.truck.position.clone();
        const ahead = new Vector3(0, 0, -this.lookAhead);
        ahead.applyEuler(this.truck.rotation);
        lookTarget.add(ahead);

        this.camera.lookAt(lookTarget);
    }
}