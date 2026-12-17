
/* ======================================
   CHANDAN PORTFOLIO - REAL 3D AI CORE
   THREE.JS ENGINE
====================================== */

import * as THREE from
"https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";


/* FIND CANVAS */

const canvas = document.getElementById("ai-canvas");

if (!canvas) {
    throw new Error("AI Canvas not found!");
}


/* CREATE SCENE */

const scene = new THREE.Scene();

scene.background = null;


/* CAMERA */

const camera = new THREE.PerspectiveCamera(
    45,
    1,
    0.1,
    100
);

camera.position.z = 6;


/* RENDERER */

const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance"
});

renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 1.5)
);

renderer.setSize(
    canvas.clientWidth,
    canvas.clientHeight,
    false
);


/* LIGHTING */

const ambientLight = new THREE.AmbientLight(
    0xffffff,
    1.2
);

scene.add(ambientLight);


const blueLight = new THREE.PointLight(
    0x00d9ff,
    30,
    15
);

blueLight.position.set(3, 3, 4);

scene.add(blueLight);


const purpleLight = new THREE.PointLight(
    0x8b5cf6,
    35,
    15
);

purpleLight.position.set(-3, -2, 3);

scene.add(purpleLight);


/* MAIN AI GROUP */

const aiGroup = new THREE.Group();

scene.add(aiGroup);


/* MAIN AI SPHERE */

const sphereGeometry = new THREE.IcosahedronGeometry(
    1.35,
    3
);

const sphereMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x071d3a,
    metalness: 0.75,
    roughness: 0.22,
    transparent: true,
    opacity: 0.92,
    emissive: 0x002b55,
    emissiveIntensity: 0.7,
    clearcoat: 1
});

const aiSphere = new THREE.Mesh(
    sphereGeometry,
    sphereMaterial
);

aiGroup.add(aiSphere);


/* NEURAL NETWORK WIREFRAME */

const wireGeometry = new THREE.IcosahedronGeometry(
    1.39,
    2
);

const wireMaterial = new THREE.MeshBasicMaterial({
    color: 0x00d9ff,
    wireframe: true,
    transparent: true,
    opacity: 0.5
});

const wireSphere = new THREE.Mesh(
    wireGeometry,
    wireMaterial
);

aiGroup.add(wireSphere);


/* INNER ENERGY SPHERE */

/* =====================================
   GLOWING ENERGY CORE
===================================== */

const energyGeometry = new THREE.SphereGeometry(
    0.17,
    32,
    32
);

const energyMaterial = new THREE.MeshBasicMaterial({
    color: 0x00d9ff
});

const energyCore = new THREE.Mesh(
    energyGeometry,
    energyMaterial
);

aiGroup.add(energyCore);


/* ENERGY GLOW */

const glowGeometry = new THREE.SphereGeometry(
    0.32,
    32,
    32
);

const glowMaterial = new THREE.MeshBasicMaterial({
    color: 0x0088ff,
    transparent: true,
    opacity: 0.15,
    blending: THREE.AdditiveBlending,
    depthWrite: false
});

const energyGlow = new THREE.Mesh(
    glowGeometry,
    glowMaterial
);

aiGroup.add(energyGlow);


const innerGeometry = new THREE.IcosahedronGeometry(
    0.85,
    2
);

const innerMaterial = new THREE.MeshBasicMaterial({
    color: 0x8b5cf6,
    wireframe: true,
    transparent: true,
    opacity: 0.28
});

const innerSphere = new THREE.Mesh(
    innerGeometry,
    innerMaterial
);

aiGroup.add(innerSphere);

/* =====================================
   AI NEURAL NETWORK CONNECTIONS
===================================== */

const networkGroup = new THREE.Group();

aiGroup.add(networkGroup);

const nodeCount = 90;
const nodePositions = [];
const nodeObjects = [];

const nodeGeometry = new THREE.SphereGeometry(0.025, 8, 8);

const nodeMaterial = new THREE.MeshBasicMaterial({
    color: 0x00d9ff,
    transparent: true,
    opacity: 0.95
});

/* CREATE NEURAL NODES */

for (let i = 0; i < nodeCount; i++) {

    const direction = new THREE.Vector3(
        Math.random() * 2 - 1,
        Math.random() * 2 - 1,
        Math.random() * 2 - 1
    ).normalize();

    const position = direction.multiplyScalar(
        1.37
    );

    nodePositions.push(position);

    const node = new THREE.Mesh(
        nodeGeometry,
        nodeMaterial
    );

    node.position.copy(position);

    networkGroup.add(node);

    nodeObjects.push(node);
}


/* CONNECT NEARBY NODES */

const connectionPositions = [];

for (let i = 0; i < nodePositions.length; i++) {

    for (let j = i + 1; j < nodePositions.length; j++) {

        const distance = nodePositions[i].distanceTo(
            nodePositions[j]
        );

        if (distance < 0.65) {

            connectionPositions.push(
                nodePositions[i].x,
                nodePositions[i].y,
                nodePositions[i].z,

                nodePositions[j].x,
                nodePositions[j].y,
                nodePositions[j].z
            );

        }

    }

}


/* CREATE NETWORK LINES */

const networkGeometry = new THREE.BufferGeometry();

networkGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(
        connectionPositions,
        3
    )
);

const networkMaterial = new THREE.LineBasicMaterial({
    color: 0x00d9ff,
    transparent: true,
    opacity: 0.5,
    blending: THREE.AdditiveBlending
});

const networkLines = new THREE.LineSegments(
    networkGeometry,
    networkMaterial
);

networkGroup.add(networkLines);



/* PARTICLES */

const particleCount = 850;

const particlePositions = new Float32Array(
    particleCount * 3
);

const particleGeometry = new THREE.BufferGeometry();

for (let i = 0; i < particleCount; i++) {

    const radius = 1.7 + Math.random() * 1.5;

    const theta = Math.random() * Math.PI * 2;

    const phi = Math.acos(
        2 * Math.random() - 1
    );

    particlePositions[i * 3] =
        radius * Math.sin(phi) * Math.cos(theta);

    particlePositions[i * 3 + 1] =
        radius * Math.sin(phi) * Math.sin(theta);

    particlePositions[i * 3 + 2] =
        radius * Math.cos(phi);

}

particleGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(particlePositions, 3)
);

const particleMaterial = new THREE.PointsMaterial({
    color: 0x00d9ff,
    size: 0.025,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false
});

const particles = new THREE.Points(
    particleGeometry,
    particleMaterial
);

aiGroup.add(particles);


/* ORBIT RINGS */

function createRing(radius, color, rotation) {

    const geometry = new THREE.TorusGeometry(
        radius,
        0.008,
        8,
        160
    );

    const material = new THREE.MeshBasicMaterial({
        color: color,
        transparent: true,
        opacity: 0.65
    });

    const ring = new THREE.Mesh(
        geometry,
        material
    );

    ring.rotation.x = rotation.x;
    ring.rotation.y = rotation.y;
    ring.rotation.z = rotation.z;

    aiGroup.add(ring);

    return ring;
}


const ringOne = createRing(
    2.05,
    0x00d9ff,
    { x: 1.1, y: 0.3, z: 0 }
);

const ringTwo = createRing(
    2.2,
    0x8b5cf6,
    { x: 0.4, y: 1.2, z: 0.5 }
);


/* MOUSE INTERACTION */

let mouseX = 0;
let mouseY = 0;

let targetX = 0;
let targetY = 0;

const visual = document.getElementById("ai-visual");

visual.addEventListener("pointermove", function(event) {

    const rect = visual.getBoundingClientRect();

    mouseX =
        ((event.clientX - rect.left) / rect.width) * 2 - 1;

    mouseY =
        ((event.clientY - rect.top) / rect.height) * 2 - 1;

});

visual.addEventListener("pointerleave", function() {

    mouseX = 0;
    mouseY = 0;

});


/* RESPONSIVE RESIZE */

function resizeScene() {

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;

    camera.updateProjectionMatrix();

    renderer.setSize(
        width,
        height,
        false
    );

}

const resizeObserver = new ResizeObserver(resizeScene);

resizeObserver.observe(visual);

resizeScene();


/* ANIMATION LOOP */

const clock = new THREE.Clock();

let animationFrame;

function animate() {

    animationFrame = requestAnimationFrame(animate);

    const elapsed = clock.getElapsedTime();

    targetX += (mouseY * 0.35 - targetX) * 0.04;

    targetY += (mouseX * 0.45 - targetY) * 0.04;


    /* MAIN ROTATION */

    aiGroup.rotation.x = targetX;

    aiGroup.rotation.y = elapsed * 0.12 + targetY;


    /* SPHERE ANIMATION */

/* NEURAL NETWORK ANIMATION */

networkGroup.rotation.y = elapsed * 0.15;
networkGroup.rotation.x = elapsed * 0.08;


/* ENERGY PULSE */

const pulse = 1 + Math.sin(elapsed * 3) * 0.12;

energyCore.scale.setScalar(pulse);

energyGlow.scale.setScalar(pulse * 1.3);

energyMaterial.opacity =
    0.7 + Math.sin(elapsed * 3) * 0.3;


    wireSphere.rotation.y = -elapsed * 0.16;

    innerSphere.rotation.x = elapsed * 0.2;

    innerSphere.rotation.z = elapsed * 0.12;


    /* PARTICLE ANIMATION */

    particles.rotation.y = elapsed * 0.04;

    particles.rotation.x = elapsed * 0.025;


    /* ORBIT ANIMATION */

    ringOne.rotation.z = elapsed * 0.12;

    ringTwo.rotation.x = 0.4 + elapsed * 0.08;


    /* LIGHT ANIMATION */

    blueLight.position.x =
        Math.sin(elapsed) * 3;

    purpleLight.position.y =
        Math.cos(elapsed) * 3;


    renderer.render(scene, camera);

}

animate();


/* CLEANUP ON PAGE EXIT */

window.addEventListener("pagehide", function() {

    cancelAnimationFrame(animationFrame);

    resizeObserver.disconnect();

    renderer.dispose();

});
