import { Vector3 } from "three";
import Truck from "../entities/Truck";
import Input from "./Input";

export default class Movement { 
    private truck: Truck;
    private input: Input; 

    private speed = 5; 

    constructor(truck: Truck, input: Input) {
        this.truck = truck;
        this.input = input;
    }

    update(dt: number) {
        const dir = new Vector3();

        if (this.input.isDown("KeyW")) dir.z -= 1;
        if (this.input.isDown("KeyS")) dir.z += 1;
        if (this.input.isDown("KeyA")) dir.x -= 1;
        if (this.input.isDown("KeyD")) dir.x += 1;

        dir.normalize(); 

        this.truck.getMesh().position.addScaledVector(dir, this.speed * dt);
    }
}