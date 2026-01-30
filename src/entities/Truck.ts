import { Group, Vector3 } from "three";
import type Input from "../systems/Input";
import Entity from "./Entity";

export default class Truck extends Entity {
    private input: Input;
    private speed = 5;
    private rotationSpeed = 2;

    constructor(model: Group, input: Input) {
        super(model);
        this.input = input;
    }

    public update(deltaTime: number) {
        this.handleMovement(deltaTime);
    }

    private handleMovement(deltaTime: number) {
        let forward = 0;
        let turn = 0;

        if (this.input.isDown("KeyW")) forward = 1;
        if (this.input.isDown("KeyS")) forward = -1;
        if (this.input.isDown("KeyA")) turn = -1;
        if (this.input.isDown("KeyD")) turn = 1;

        this.model.rotation.y -= turn * this.rotationSpeed * deltaTime;

        if (forward !== 0) {
            const direction = new Vector3(0, 0, -forward);
            direction.applyEuler(this.model.rotation);
            this.model.position.add(direction.multiplyScalar(this.speed * deltaTime));
        }
    }
}