import type { Group } from "three";

export default abstract class Entity {
    protected model: Group;

    constructor(model: Group) {
        this.model = model;
    }

    public get position() {
        return this.model.position;
    }

    public get rotation() {
        return this.model.rotation;
    }

    public abstract update(deltaTime: number): void;
}