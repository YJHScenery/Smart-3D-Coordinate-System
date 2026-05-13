import {
    BoxGeometry,
    SphereGeometry,
    MeshBasicMaterial,
    Mesh,
    Vector3
} from 'three';

class ObjectFactory {
    static createCube(position = new Vector3(0, 0, 0), size = 0.5) {
        const geometry = new BoxGeometry(size, size, size);
        const material = new MeshBasicMaterial({
            color: 0xff4444,
            transparent: true,
            opacity: 0.9
        });
        
        const cube = new Mesh(geometry, material);
        cube.position.copy(position);
        cube.userData = { type: 'cube', size: size };
        
        return cube;
    }

    static createSphere(position = new Vector3(0, 0, 0), radius = 0.3) {
        const geometry = new SphereGeometry(radius, 16, 16);
        const material = new MeshBasicMaterial({
            color: 0xff4444,
            transparent: true,
            opacity: 0.9
        });
        
        const sphere = new Mesh(geometry, material);
        sphere.position.copy(position);
        sphere.userData = { type: 'sphere', radius: radius };
        
        return sphere;
    }

    static createCustomObject(type, position, options = {}) {
        switch (type) {
            case 'cube':
                return this.createCube(position, options.size || 0.5);
            case 'sphere':
                return this.createSphere(position, options.radius || 0.3);
            default:
                throw new Error(`Unsupported object type: ${type}`);
        }
    }
}

export { ObjectFactory };