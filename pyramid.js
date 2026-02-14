const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.set(0, -0.1, 3.5);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0xf5f5f5); // ашық ақ-сұр фон
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

// 💡 Жарықтар
const light = new THREE.PointLight(0xffffff, 1);
light.position.set(5, 5, 5);
light.castShadow = true;
scene.add(light);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

// 🔺 Пирамида
const geometry = new THREE.ConeGeometry(1, 2, 4);
const material = new THREE.MeshStandardMaterial({
    color: 0x1e3a8a,   // қою көк (өте әдемі)
    metalness: 0.4,
    roughness: 0.3
});
const pyramid = new THREE.Mesh(geometry, material);
pyramid.castShadow = true;
scene.add(pyramid);


// 🖱️ Мышкамен басқару
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

// 🎬 Анимация
function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
}
animate();
