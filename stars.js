import * as THREE from 'three';

// scene camera and renderer
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// create 500 star positions ( 500 * 3 )
const starCount = 500;
const positions = new Float32Array(starCount * 3);

for (let i = 0; i < starCount * 3; i += 3) {
  // spread stars across a cube from -50 to +50 on each axis randomly
  positions[i] = (Math.random() - 0.5) * 100;     // x
  positions[i + 1] = (Math.random() - 0.5) * 100; // y
  positions[i + 2] = (Math.random() - 0.5) * 100; // z
}

// build BufferGeometry
const starGeometry = new THREE.BufferGeometry();
starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

// configure PointsMaterial
const starMaterial = new THREE.PointsMaterial({
  color: 0xffffff,
  size: 0.35,
  sizeAttenuation: true, // Stars shrink with distance from the camera
  transparent: true,
  opacity: 0.9,
});

// create Points and add to scene
const stars = new THREE.Points(starGeometry, starMaterial);
scene.add(stars);

// animation loop
function animate() {
  requestAnimationFrame(animate);

  stars.rotation.y += 0.0005;
  stars.rotation.x += 0.0002;

  renderer.render(scene, camera);
}

animate();