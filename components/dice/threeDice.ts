import * as THREE from "three";
import type { PolyhedralShape } from "./PolyhedralRoller";

type Face = {
    vertices: THREE.Vector3[];
    normal: THREE.Vector3;
    center: THREE.Vector3;
    right: THREE.Vector3;
    up: THREE.Vector3;
    rollable: boolean;
};

const pips: readonly (readonly number[])[] = [
    [4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8],
];
const cellSize = 128;
const renderSize = 160;
// Sharing a renderer avoids exhausting WebGL contexts when a sheet has many dice.
let renderer: THREE.WebGLRenderer | undefined;
let rendererUsers = 0;

function acquireRenderer() {
    if (!renderer) {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setPixelRatio(1);
        renderer.setSize(renderSize, renderSize, false);
        renderer.setClearColor(0x000000, 0);
    }
    rendererUsers++;
    return renderer;
}

function releaseRenderer() {
    rendererUsers--;
    if (rendererUsers === 0 && renderer) {
        renderer.dispose();
        renderer.forceContextLoss();
        renderer = undefined;
    }
}

function makeFace(vertices: THREE.Vector3[], rollable = true, pointUp = false): Face {
    const center = vertices.reduce((sum, vertex) => sum.add(vertex), new THREE.Vector3()).divideScalar(vertices.length);
    const normal = new THREE.Vector3().crossVectors(
        vertices[1].clone().sub(vertices[0]),
        vertices[2].clone().sub(vertices[0]),
    ).normalize();
    if (normal.dot(center) < 0) normal.negate();

    const reference = pointUp
        ? vertices[0].clone().sub(center)
        : Math.abs(normal.y) > 0.9 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(0, 1, 0);
    const right = new THREE.Vector3().crossVectors(reference, normal).normalize();
    const up = new THREE.Vector3().crossVectors(normal, right).normalize();
    vertices.sort((a, b) => {
        const aOffset = a.clone().sub(center);
        const bOffset = b.clone().sub(center);
        return Math.atan2(aOffset.dot(up), aOffset.dot(right)) - Math.atan2(bOffset.dot(up), bOffset.dot(right));
    });
    return { vertices, normal, center, right, up, rollable };
}

function geometryFaces(geometry: THREE.BufferGeometry, pointUp = false): Face[] {
    const positions = geometry.getAttribute("position");
    const indices = geometry.getIndex();
    const count = indices ? indices.count : positions.count;
    const groups: { normal: THREE.Vector3; vertices: THREE.Vector3[] }[] = [];

    for (let i = 0; i < count; i += 3) {
        const vertices = [0, 1, 2].map((offset) => {
            const index = indices ? indices.getX(i + offset) : i + offset;
            return new THREE.Vector3().fromBufferAttribute(positions, index);
        });
        const normal = new THREE.Vector3().crossVectors(
            vertices[1].clone().sub(vertices[0]),
            vertices[2].clone().sub(vertices[0]),
        ).normalize();
        let group = groups.find((candidate) => candidate.normal.dot(normal) > 0.99999);
        if (!group) {
            group = { normal, vertices: [] };
            groups.push(group);
        }
        for (const vertex of vertices) {
            if (!group.vertices.some((existing) => existing.distanceToSquared(vertex) < 0.000001)) {
                group.vertices.push(vertex);
            }
        }
    }
    geometry.dispose();
    return groups.map((group) => makeFace(group.vertices, true, pointUp));
}

function prismFaces(): Face[] {
    const top: THREE.Vector3[] = [];
    const bottom: THREE.Vector3[] = [];
    for (let i = 0; i < 3; i++) {
        const angle = (i * Math.PI * 2) / 3;
        top.push(new THREE.Vector3(Math.cos(angle), 0.8, Math.sin(angle)));
        bottom.push(new THREE.Vector3(Math.cos(angle), -0.8, Math.sin(angle)));
    }
    return [
        ...top.map((vertex, i) => makeFace([vertex, top[(i + 1) % 3], bottom[(i + 1) % 3], bottom[i]])),
        makeFace(top, false),
        makeFace(bottom, false),
    ];
}

function d10Faces(): Face[] {
    const height = 1.3;
    // This height keeps each four-vertex trapezohedron face planar.
    const ringHeight = height * (1 - Math.cos(Math.PI / 5)) / (1 + Math.cos(Math.PI / 5));
    const ring = Array.from({ length: 10 }, (_, i) => {
        const angle = i * Math.PI / 5;
        return new THREE.Vector3(Math.cos(angle), Math.sin(angle), i % 2 === 0 ? ringHeight : -ringHeight);
    });
    const top = new THREE.Vector3(0, 0, height);
    const bottom = new THREE.Vector3(0, 0, -height);
    return Array.from({ length: 10 }, (_, i) => {
        const first = (2 * Math.floor(i / 2) + (i % 2)) % 10;
        return makeFace([
            i % 2 === 0 ? top : bottom,
            ring[first],
            ring[(first + 1) % 10],
            ring[(first + 2) % 10],
        ], true, true);
    });
}

function getFaces(shape: PolyhedralShape): Face[] {
    switch (shape) {
        case 3: return prismFaces();
        case 4: return geometryFaces(new THREE.TetrahedronGeometry(1.2), true);
        case 6: return geometryFaces(new THREE.BoxGeometry(1.35, 1.35, 1.35));
        case 8: return geometryFaces(new THREE.OctahedronGeometry(1.2), true);
        case 10: return d10Faces();
        case 12: return geometryFaces(new THREE.DodecahedronGeometry(1.2), true);
        case 20: return geometryFaces(new THREE.IcosahedronGeometry(1.2), true);
    }
}

function makeAtlas(shape: PolyhedralShape, allFaces: Face[], values?: readonly number[]) {
    const columns = Math.ceil(Math.sqrt(allFaces.length));
    const rows = Math.ceil(allFaces.length / columns);
    const canvas = document.createElement("canvas");
    canvas.width = columns * cellSize;
    canvas.height = rows * cellSize;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Unable to create the Dycen face textures.");
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#075985";
    context.textAlign = "center";
    context.textBaseline = "middle";

    let rollIndex = 0;
    allFaces.forEach((face, index) => {
        if (!face.rollable) return;
        const x = (index % columns + 0.5) * cellSize;
        const y = (Math.floor(index / columns) + 0.5) * cellSize;
        if (shape === 6 && values === undefined) {
            for (const pip of pips[rollIndex]) {
                context.beginPath();
                context.arc(x + (pip % 3 - 1) * 16, y + (Math.floor(pip / 3) - 1) * 16, 6, 0, Math.PI * 2);
                context.fill();
            }
        } else {
            const text = String(values === undefined ? rollIndex + 1 : values[rollIndex]);
            const radius = Math.max(...face.vertices.map((vertex) => vertex.distanceTo(face.center)));
            const points = face.vertices.map((vertex) => {
                const offset = vertex.clone().sub(face.center);
                return {
                    x: offset.dot(face.right) * cellSize / (radius * 2),
                    y: -offset.dot(face.up) * cellSize / (radius * 2),
                };
            });
            // Fit the text inside the face at both its top and bottom edges.
            function widthAt(height: number) {
                const intersections: number[] = [];
                points.forEach((point, pointIndex) => {
                    const next = points[(pointIndex + 1) % points.length];
                    if ((point.y <= height && next.y > height) || (next.y <= height && point.y > height)) {
                        intersections.push(point.x + (next.x - point.x) * (height - point.y) / (next.y - point.y));
                    }
                });
                if (intersections.length < 2) return 0;
                return 2 * Math.min(-Math.min(...intersections), Math.max(...intersections));
            }
            let fontSize = 52;
            let width = 0;
            do {
                context.font = `900 ${fontSize}px sans-serif`;
                const metrics = context.measureText(text);
                width = Math.min(72, widthAt(-metrics.actualBoundingBoxAscent - 3), widthAt(metrics.actualBoundingBoxDescent + 3));
                if (width >= metrics.width) break;
                fontSize -= 2;
            } while (fontSize >= 12);
            if (width <= 0) throw new Error("Unable to fit a Dycen face value.");
            context.fillText(text, x, y, width);
        }
        rollIndex++;
    });
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 1;
    return { texture, columns, rows };
}

export function createThreeDie(canvas: HTMLCanvasElement, shape: PolyhedralShape, values?: readonly number[]) {
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Unable to display the 3D Dycen.");
    const allFaces = getFaces(shape);
    const rollFaces = allFaces.filter((face) => face.rollable);
    if (rollFaces.length !== shape) throw new Error(`Invalid d${shape} geometry.`);
    const { texture, columns, rows } = makeAtlas(shape, allFaces, values);
    const positions: number[] = [];
    const uvs: number[] = [];
    const edges: number[] = [];

    allFaces.forEach((face, faceIndex) => {
        const radius = Math.max(...face.vertices.map((vertex) => vertex.distanceTo(face.center)));
        const addVertex = (vertex: THREE.Vector3) => {
            positions.push(vertex.x, vertex.y, vertex.z);
            const offset = vertex.clone().sub(face.center);
            uvs.push(
                (faceIndex % columns + 0.5 + offset.dot(face.right) / (radius * 2)) / columns,
                1 - (Math.floor(faceIndex / columns) + 0.5 - offset.dot(face.up) / (radius * 2)) / rows,
            );
        };
        for (let i = 1; i < face.vertices.length - 1; i++) {
            addVertex(face.vertices[0]);
            addVertex(face.vertices[i]);
            addVertex(face.vertices[i + 1]);
        }
        face.vertices.forEach((vertex, index) => {
            const next = face.vertices[(index + 1) % face.vertices.length];
            edges.push(vertex.x, vertex.y, vertex.z, next.x, next.y, next.z);
        });
    });

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    const edgeGeometry = new THREE.BufferGeometry();
    edgeGeometry.setAttribute("position", new THREE.Float32BufferAttribute(edges, 3));
    const material = new THREE.MeshBasicMaterial({ map: texture, polygonOffset: true, polygonOffsetFactor: 1 });
    const edgeMaterial = new THREE.LineBasicMaterial({ color: 0x075985 });
    const group = new THREE.Group();
    group.add(new THREE.Mesh(geometry, material), new THREE.LineSegments(edgeGeometry, edgeMaterial));
    const scene = new THREE.Scene();
    scene.add(group);
    const camera = new THREE.OrthographicCamera(-1.65, 1.65, 1.65, -1.65, 0.1, 10);
    camera.position.z = 5;
    const webgl = acquireRenderer();
    canvas.width = renderSize;
    canvas.height = renderSize;
    const drawingContext: CanvasRenderingContext2D = context;

    function render() {
        webgl.render(scene, camera);
        drawingContext.clearRect(0, 0, renderSize, renderSize);
        drawingContext.drawImage(webgl.domElement, 0, 0);
    }

    function orientation(index: number) {
        const face = rollFaces[index];
        // Rotate the chosen face and its text upright toward the camera.
        const basis = new THREE.Matrix4().makeBasis(face.right, face.up, face.normal);
        const target = new THREE.Quaternion().setFromRotationMatrix(basis).invert();
        return new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.2, 0.25, 0, "YXZ")).multiply(target);
    }

    group.quaternion.copy(orientation(0));
    render();
    return {
        group,
        orientation,
        render,
        setFaces(nextValues?: readonly number[]) {
            const next = makeAtlas(shape, allFaces, nextValues).texture;
            material.map?.dispose();
            material.map = next;
            material.needsUpdate = true;
            render();
        },
        dispose() {
            geometry.dispose();
            edgeGeometry.dispose();
            material.map?.dispose();
            material.dispose();
            edgeMaterial.dispose();
            releaseRenderer();
        },
    };
}
