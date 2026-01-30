import { GLTFLoader, type GLTF } from "three/examples/jsm/Addons.js";
import { Group } from "three";

export default class AssetLoader {
    private static gltfLoader = new GLTFLoader();

    static async loadGLTF(path: string): Promise<Group> {
        try {
            const gltf: GLTF = await this.gltfLoader.loadAsync(path);
            return gltf.scene;
        } catch (error) {
            console.error(`Failed to load GLTF from ${path}:`, error);
            throw error;
        }
    }
}