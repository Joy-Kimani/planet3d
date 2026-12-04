import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// 1. Create a scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x080414);

// 2. Create a camera
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

// camera.position.z = 5;
camera.position.set(0, 3, 6);

// 3. Create a renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });

renderer.setSize(window.innerWidth, window.innerHeight);

document.getElementById('scene').appendChild(renderer.domElement);

//must be after renderer and camera are initialized
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.update();


// 4. Create planet geometry
const geometry = new THREE.SphereGeometry(1, 32, 32);

// 5. Create planet material
const material = new THREE.MeshStandardMaterial({
    color: 0x8b5cf6,
    roughness: 0.7
});

// 6. Combine geometry and material
const planet = new THREE.Mesh(geometry, material);

scene.add(planet);

// add the rings
const ringGeometry = new THREE.TorusGeometry(
    1.5,  // Radius
    0.08, // Tube thickness
    16,   // Radial segments
    100   // Tubular segments
);

const ringMaterial = new THREE.MeshBasicMaterial({
    color: 'rgb(128, 0, 128)'
});

const ring = new THREE.Mesh(ringGeometry, ringMaterial);

planet.add(ring);


ring.rotation.x = Math.PI / 4;


// create 500 star positions ( 500 * 3 )
const starCount = 500;
const positions = new Float32Array(starCount * 3);

for (let i = 0; i < starCount * 3; i += 3) {
  let x = 0;
  let y = 0;
  let z = 0;

  // keep stars at least 15 units away so they don't clip through the planet/rings
  while (x * x + y * y + z * z < 15 * 15) {
    x = (Math.random() - 0.5) * 140;
    y = (Math.random() - 0.5) * 140;
    z = (Math.random() - 0.5) * 140;
  }

  positions[i] = x;
  positions[i + 1] = y;
  positions[i + 2] = z;
}

// build BufferGeometry
const starGeometry = new THREE.BufferGeometry();
starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

// configure PointsMaterial
const starMaterial = new THREE.PointsMaterial({
  color: 0xffffff,
  size: 0.35,
  sizeAttenuation: true,
  transparent: true,
  opacity: 0.9,
});

// create Points and add to scene
const stars = new THREE.Points(starGeometry, starMaterial);
scene.add(stars);


// 7. Add lighting
const light = new THREE.PointLight(0xffffff, 30);
light.position.set(3, 3, 5);

scene.add(light);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

// 8. Animation loop
// function animate() {
//     requestAnimationFrame(animate);

//     planet.rotation.y += 0.005;
//     planet.rotation.x += 0.002;

//     renderer.render(scene, camera);
// }

// animate();
const clock = new THREE.Clock();

function animate() {
    const elapsedTime = clock.getElapsedTime();

    planet.rotation.y = elapsedTime * 0.9;
    ring.rotation.z = elapsedTime * 0.1;
    stars.rotation.y = elapsedTime * 0.02;

    renderer.render(scene, camera);
    controls.update();
}

renderer.setAnimationLoop(animate);

// 9. Handle window resizing
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
});

