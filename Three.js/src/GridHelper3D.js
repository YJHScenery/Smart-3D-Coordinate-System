import {
    Group,
    BufferGeometry,
    Float32BufferAttribute,
    LineBasicMaterial,
    LineSegments,
    MeshBasicMaterial,
    PlaneGeometry,
    Mesh,
    Color
} from 'three';

class GridHelper3D {
    constructor() {
        this.group = new Group();
        this.stepSize = 1.0;
        this.maxRange = 50;
        this.xyGrid = null;
        this.yzGrid = null;
        this.xzGrid = null;
        this.xyPlane = null;
        this.yzPlane = null;
        this.xzPlane = null;
        
        this.createPlanes();
        this.createGrids();
    }

    createPlanes() {
        const planeGeometry = new PlaneGeometry(this.maxRange * 2, this.maxRange * 2);
        
        this.xyPlane = new Mesh(planeGeometry, new MeshBasicMaterial({
            color: 0x1a1a2e,
            transparent: true,
            opacity: 0.1,
            side: 2
        }));
        this.xyPlane.rotation.x = -Math.PI / 2;
        this.group.add(this.xyPlane);

        this.yzPlane = new Mesh(planeGeometry.clone(), new MeshBasicMaterial({
            color: 0x1a1a2e,
            transparent: true,
            opacity: 0.08,
            side: 2
        }));
        this.yzPlane.rotation.y = Math.PI / 2;
        this.group.add(this.yzPlane);

        this.xzPlane = new Mesh(planeGeometry.clone(), new MeshBasicMaterial({
            color: 0x1a1a2e,
            transparent: true,
            opacity: 0.08,
            side: 2
        }));
        this.group.add(this.xzPlane);
    }

    createGrids() {
        this.xyGrid = this.createGridGeometry('xy');
        this.yzGrid = this.createGridGeometry('yz');
        this.xzGrid = this.createGridGeometry('xz');
        
        this.group.add(this.xyGrid);
        this.group.add(this.yzGrid);
        this.group.add(this.xzGrid);
    }

    createGridGeometry(plane) {
        const geometry = new BufferGeometry();
        const positions = [];
        const colors = [];
        
        const majorColor = new Color(0x444466);
        const minorColor = new Color(0x222244);
        
        for (let i = -this.maxRange; i <= this.maxRange; i += this.stepSize) {
            const isMajor = Math.abs(i) % 5 < 0.001 || Math.abs(i) % 10 < 0.001;
            const color = isMajor ? majorColor : minorColor;
            const lineWidth = isMajor ? 2 : 1;
            
            if (plane === 'xy') {
                positions.push(-this.maxRange, 0, i, this.maxRange, 0, i);
                positions.push(i, 0, -this.maxRange, i, 0, this.maxRange);
                colors.push(color.r, color.g, color.b, color.r, color.g, color.b);
                colors.push(color.r, color.g, color.b, color.r, color.g, color.b);
            } else if (plane === 'yz') {
                positions.push(0, -this.maxRange, i, 0, this.maxRange, i);
                positions.push(0, i, -this.maxRange, 0, i, this.maxRange);
                colors.push(color.r, color.g, color.b, color.r, color.g, color.b);
                colors.push(color.r, color.g, color.b, color.r, color.g, color.b);
            } else if (plane === 'xz') {
                positions.push(-this.maxRange, i, 0, this.maxRange, i, 0);
                positions.push(i, -this.maxRange, 0, i, this.maxRange, 0);
                colors.push(color.r, color.g, color.b, color.r, color.g, color.b);
                colors.push(color.r, color.g, color.b, color.r, color.g, color.b);
            }
        }
        
        geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
        geometry.setAttribute('color', new Float32BufferAttribute(colors, 3));
        
        const material = new LineBasicMaterial({
            vertexColors: true,
            transparent: true,
            opacity: 0.8
        });
        
        return new LineSegments(geometry, material);
    }

    updateStepSize(distance) {
        let newStepSize;
        
        if (distance < 15) {
            newStepSize = 0.1;
        } else if (distance < 30) {
            newStepSize = 0.5;
        } else {
            newStepSize = 1.0;
        }
        
        if (newStepSize !== this.stepSize) {
            this.stepSize = newStepSize;
            this.rebuildGrids();
        }
    }

    rebuildGrids() {
        if (this.xyGrid) {
            this.group.remove(this.xyGrid);
            this.group.remove(this.yzGrid);
            this.group.remove(this.xzGrid);
            
            this.xyGrid.geometry.dispose();
            this.xyGrid.material.dispose();
            this.yzGrid.geometry.dispose();
            this.yzGrid.material.dispose();
            this.xzGrid.geometry.dispose();
            this.xzGrid.material.dispose();
        }
        
        this.xyGrid = this.createGridGeometry('xy');
        this.yzGrid = this.createGridGeometry('yz');
        this.xzGrid = this.createGridGeometry('xz');
        
        this.group.add(this.xyGrid);
        this.group.add(this.yzGrid);
        this.group.add(this.xzGrid);
    }
}

export { GridHelper3D };