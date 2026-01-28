import { Scene, PerspectiveCamera, WebGLRenderer, Object3D } from "three";

export default class SceneManager {
    private scene: Scene; 
    private camera: PerspectiveCamera
    private renderer: WebGLRenderer

    constructor() {
        this.initScene();
    }

    private initScene() {
        this.scene = new Scene();

        const aspect = window.innerWidth / window.innerHeight; 
        this.camera = new PerspectiveCamera(75, aspect, 0.1, 1000);
        this.camera.position.z = 5;

        this.renderer = new WebGLRenderer();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.render(this.scene, this.camera);

        document.body.appendChild(this.renderer.domElement);

        window.addEventListener("resize", () => this.onResize());
    }

    public render() {
        this.renderer.render(this.scene, this.camera);
    }

    public onResize() {
        if (this.camera instanceof PerspectiveCamera) {
            this.camera.aspect = window.innerWidth / window.innerHeight; 
            this.camera.updateProjectionMatrix();
        }
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.render();
    }

    public addMesh(entity: Object3D) {
        this.scene.add(entity);
    }
}