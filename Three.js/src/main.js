import {
    Scene,
    PerspectiveCamera,
    WebGLRenderer,
    Color,
    Vector3,
    Vector2,
    Matrix4,
    Quaternion,
    Raycaster,
    MeshBasicMaterial,
    Mesh
} from 'three';

import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GridHelper3D } from './GridHelper3D.js';
import { AxisHelper } from './AxisHelper.js';

class SmartCoordinateSystem {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controls = null;
        this.gridHelper = null;
        this.axisHelper = null;
        this.raycaster = new Raycaster();
        this.mouse = new Vector2();
        this.pickedObject = null;
        this.initialCameraPosition = new Vector3(10, 10, 10);
        this.initialCameraTarget = new Vector3(0, 0, 0);
        this.initialCameraQuaternion = new Quaternion();

        this.init();
    }

    init() {
        this.setupScene();
        this.setupCamera();
        this.setupRenderer();
        this.setupControls();
        this.setupGrid();
        this.setupAxes();
        this.setupEventListeners();
        this.animate();
    }

    setupScene() {
        this.scene = new Scene();
        this.scene.background = new Color(0x0a0a0f);
    }

    setupCamera() {
        const aspect = window.innerWidth / window.innerHeight;
        this.camera = new PerspectiveCamera(60, aspect, 0.1, 1000);
        this.camera.position.copy(this.initialCameraPosition);
        this.camera.lookAt(this.initialCameraTarget);
        this.initialCameraQuaternion.copy(this.camera.quaternion);
    }

    setupRenderer() {
        this.renderer = new WebGLRenderer({ antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        document.getElementById('container').appendChild(this.renderer.domElement);
    }

    setupControls() {
        this.controls = new OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.05;
        this.controls.minDistance = 2;
        this.controls.maxDistance = 100;
        this.controls.addEventListener('change', () => this.onCameraChange());
    }

    setupGrid() {
        this.gridHelper = new GridHelper3D();
        this.scene.add(this.gridHelper.group);
    }

    setupAxes() {
        this.axisHelper = new AxisHelper();
        this.scene.add(this.axisHelper.group);
    }

    setupEventListeners() {
        window.addEventListener('resize', () => this.onWindowResize());
        window.addEventListener('keydown', (event) => this.onKeyDown(event));
        this.renderer.domElement.addEventListener('mousemove', (event) => this.onMouseMove(event));

        document.getElementById('addCube').addEventListener('click', () => this.addCube());
        document.getElementById('addSphere').addEventListener('click', () => this.addSphere());
    }

    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    onKeyDown(event) {
        if (event.ctrlKey && event.key === 'r') {
            this.resetView();
        }
    }

    onMouseMove(event) {
        this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

        this.raycaster.setFromCamera(this.mouse, this.camera);
        const intersects = this.raycaster.intersectObjects([this.gridHelper.xyPlane, this.gridHelper.yzPlane, this.gridHelper.xzPlane]);

        if (intersects.length > 0) {
            const point = intersects[0].point;
            document.getElementById('coord-x').textContent = point.x.toFixed(2);
            document.getElementById('coord-y').textContent = point.y.toFixed(2);
            document.getElementById('coord-z').textContent = point.z.toFixed(2);
        }
    }

    onCameraChange() {
        const distance = this.camera.position.length();
        this.gridHelper.updateStepSize(distance);
    }

    resetView() {
        this.camera.position.copy(this.initialCameraPosition);
        this.camera.quaternion.copy(this.initialCameraQuaternion);
        this.controls.target.copy(this.initialCameraTarget);
        this.controls.update();
    }

    addCube(position = new Vector3(2.5, 1.5, 2.5)) {
        import('./ObjectFactory.js').then(({ ObjectFactory }) => {
            const cube = ObjectFactory.createCube(position);
            this.scene.add(cube);
        });
    }

    addSphere(position = new Vector3(-2.5, 2.0, -2.5)) {
        import('./ObjectFactory.js').then(({ ObjectFactory }) => {
            const sphere = ObjectFactory.createSphere(position);
            this.scene.add(sphere);
        });
    }

    animate() {
        requestAnimationFrame(() => this.animate());
        this.controls.update();
        this.renderer.render(this.scene, this.camera);
    }
}

const app = new SmartCoordinateSystem();

export { SmartCoordinateSystem, app };