import { Scene, PerspectiveCamera, WebGLRenderer, Object3D, AmbientLight, DirectionalLight } from "three";

export default class SceneManager {
    private scene: Scene; 
    private camera: PerspectiveCamera;
    private renderer: WebGLRenderer;

    constructor() {
        this.initScene();
    }

    private initScene() {
        this.scene = new Scene();

        const aspect = window.innerWidth / window.innerHeight; 
        this.camera = new PerspectiveCamera(75, aspect, 0.1, 1000);
        this.camera.position.set(0, 5, 10);
        this.camera.lookAt(0, 0, 0);

        this.renderer = new WebGLRenderer({ antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);

        this.setupLights();

        document.body.appendChild(this.renderer.domElement);

        window.addEventListener("resize", () => this.onResize());
    }

    private setupLights() {
        const ambientLight = new AmbientLight(0xffffff, 0.5);
        this.scene.add(ambientLight);

        const directionalLight = new DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(5, 10, 5);
        this.scene.add(directionalLight);
    }

    public render() {
        this.renderer.render(this.scene, this.camera);
    }

    public getCamera() {
        return this.camera;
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

    public removeMesh(entity: Object3D) {
        this.scene.remove(entity);
    }
}