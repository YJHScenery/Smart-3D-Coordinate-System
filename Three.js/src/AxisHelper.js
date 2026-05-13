import {
    Group,
    BufferGeometry,
    Float32BufferAttribute,
    LineBasicMaterial,
    LineSegments,
    Mesh,
    MeshBasicMaterial,
    ConeGeometry,
    Color,
    Vector3
} from 'three';

class AxisHelper {
    constructor() {
        this.group = new Group();
        this.axisLength = 50;
        this.arrowLength = 2;
        this.arrowRadius = 0.15;
        
        this.createAxes();
    }

    createAxes() {
        this.createAxisLine(new Vector3(0, 0, 0), new Vector3(this.axisLength, 0, 0), 0xff4444, 'X');
        this.createAxisLine(new Vector3(0, 0, 0), new Vector3(0, this.axisLength, 0), 0x44ff44, 'Y');
        this.createAxisLine(new Vector3(0, 0, 0), new Vector3(0, 0, this.axisLength), 0x4444ff, 'Z');

        this.createAxisLine(new Vector3(0, 0, 0), new Vector3(-this.axisLength, 0, 0), 0xff4444, 'X');
        this.createAxisLine(new Vector3(0, 0, 0), new Vector3(0, -this.axisLength, 0), 0x44ff44, 'Y');
        this.createAxisLine(new Vector3(0, 0, 0), new Vector3(0, 0, -this.axisLength), 0x4444ff, 'Z');

        this.createArrow(new Vector3(this.axisLength, 0, 0), new Vector3(1, 0, 0), 0xff4444);
        this.createArrow(new Vector3(0, this.axisLength, 0), new Vector3(0, 1, 0), 0x44ff44);
        this.createArrow(new Vector3(0, 0, this.axisLength), new Vector3(0, 0, 1), 0x4444ff);
    }

    createAxisLine(start, end, color, label) {
        const geometry = new BufferGeometry();
        const positions = [start.x, start.y, start.z, end.x, end.y, end.z];
        
        geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
        
        const material = new LineBasicMaterial({
            color: color,
            linewidth: 3
        });
        
        const line = new LineSegments(geometry, material);
        this.group.add(line);
    }

    createArrow(position, direction, color) {
        const coneGeometry = new ConeGeometry(this.arrowRadius, this.arrowLength, 16);
        
        const material = new MeshBasicMaterial({
            color: color
        });
        
        const arrow = new Mesh(coneGeometry, material);
        arrow.position.copy(position);
        arrow.lookAt(direction.clone().multiplyScalar(this.axisLength + 1));
        
        this.group.add(arrow);
    }
}

export { AxisHelper };