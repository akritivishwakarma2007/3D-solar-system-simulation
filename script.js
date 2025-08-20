// Scene setup
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / (window.innerHeight * 0.7), 0.1, 1000);
camera.position.set(0, 50, 100);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight * 0.7);
document.getElementById('canvas-container').appendChild(renderer.domElement);

// Lighting
const sunLight = new THREE.PointLight(0xffffff, 1.5, 500);
sunLight.position.set(0, 0, 0);
scene.add(sunLight);
const ambientLight = new THREE.AmbientLight(0x404040, 0.2);
scene.add(ambientLight);

// Planets data with tripled radius
const planets = [
    { name: 'Mercury', radius: 1.5, distance: 10, speed: 0.02, color: 0xaaaaaa },
    { name: 'Venus', radius: 2.4, distance: 15, speed: 0.015, color: 0xffcc00 },
    { name: 'Earth', radius: 3, distance: 20, speed: 0.01, color: 0x0000ff },
    { name: 'Mars', radius: 2.1, distance: 25, speed: 0.008, color: 0xff0000 },
    { name: 'Jupiter', radius: 6, distance: 35, speed: 0.005, color: 0xffa500 },
    { name: 'Saturn', radius: 5.4, distance: 45, speed: 0.004, color: 0xffff00 },
    { name: 'Uranus', radius: 3.6, distance: 55, speed: 0.003, color: 0x00ffff },
    { name: 'Neptune', radius: 3.6, distance: 65, speed: 0.002, color: 0x00008b }
];

// Create Sun
const sunGeometry = new THREE.SphereGeometry(5, 32, 32);
const sunMaterial = new THREE.MeshBasicMaterial({ color: 0xffff00 });
const sun = new THREE.Mesh(sunGeometry, sunMaterial);
scene.add(sun);

// Create planets
const planetMeshes = [];
planets.forEach(planet => {
    const geometry = new THREE.SphereGeometry(planet.radius, 32, 32);
    const material = new THREE.MeshPhongMaterial({ color: planet.color });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.x = planet.distance;
    planetMeshes.push({ mesh, ...planet, currentSpeed: planet.speed });
    scene.add(mesh);
});

// Background stars
const starGeometry = new THREE.BufferGeometry();
const starMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 0.1 });
const starVertices = [];
for (let i = 0; i < 1000; i++) {
    starVertices.push(
        (Math.random() - 0.5) * 500,
        (Math.random() - 0.5) * 500,
        (Math.random() - 0.5) * 500
    );
}
starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
const stars = new THREE.Points(starGeometry, starMaterial);
scene.add(stars);

// Animation control
const clock = new THREE.Clock();
let isPaused = false;

// Speed controls
const controlsDiv = document.getElementById('planet-controls');
planetMeshes.forEach((planet, index) => {
    const div = document.createElement('div');
    div.className = 'planet-control';
    div.innerHTML = `
        <label>${planet.name}</label>
        <input type="range" min="0" max="0.1" step="0.001" value="${planet.currentSpeed}">
        <span>${(planet.currentSpeed * 100).toFixed(1)}%</span>
    `;
    const slider = div.querySelector('input');
    const speedDisplay = div.querySelector('span');
    slider.addEventListener('input', () => {
        planet.currentSpeed = parseFloat(slider.value);
        speedDisplay.textContent = (planet.currentSpeed * 100).toFixed(1) + '%';
    });
    controlsDiv.appendChild(div);
});

// Pause/Resume
document.getElementById('pause-resume').addEventListener('click', () => {
    isPaused = !isPaused;
    document.getElementById('pause-resume').textContent = isPaused ? 'Resume' : 'Pause';
});

// Dark/Light mode toggle
document.getElementById('theme-toggle').addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
});

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    if (!isPaused) {
        const delta = clock.getDelta();
        planetMeshes.forEach(planet => {
            const angle = Date.now() * planet.currentSpeed;
            planet.mesh.position.x = planet.distance * Math.cos(angle);
            planet.mesh.position.z = planet.distance * Math.sin(angle);
            planet.mesh.rotation.y += 0.01; // Planet self-rotation
        });
    }
    renderer.render(scene, camera);
}
animate();

// Responsive canvas
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / (window.innerHeight * 0.7);
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight * 0.7);
});