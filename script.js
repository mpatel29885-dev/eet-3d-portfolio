
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

// Scene
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(
    75,
    1,
    0.1,
    1000
);

camera.position.z = 5;

// Renderer
const container = document.getElementById("three-container");

const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
container.appendChild(renderer.domElement);

// Create 3D Sphere
const geometry = new THREE.SphereGeometry(1.3, 64, 64);

const material = new THREE.MeshStandardMaterial({
    color: 0x9b5cff,
    metalness: 0.6,
    roughness: 0.2
});

const sphere = new THREE.Mesh(geometry, material);
scene.add(sphere);

// Create Ring
const ringGeometry = new THREE.TorusGeometry(
    1.7,
    0.035,
    16,
    100
);

const ringMaterial = new THREE.MeshStandardMaterial({
    color: 0xc4b5fd,
    metalness: 0.8,
    roughness: 0.2
});

const ring = new THREE.Mesh(ringGeometry, ringMaterial);
ring.rotation.x = 1.1;
scene.add(ring);

// Lights
const light1 = new THREE.PointLight(0xffffff, 3);
light1.position.set(3, 3, 4);
scene.add(light1);

const light2 = new THREE.PointLight(0x8b5cf6, 3);
light2.position.set(-3, -2, 3);
scene.add(light2);

const ambientLight = new THREE.AmbientLight(0xffffff, 1);
scene.add(ambientLight);

// Create Stars
const starGeometry = new THREE.BufferGeometry();
const starCount = 500;

const starPositions = [];

for (let i = 0; i < starCount; i++) {
    const x = (Math.random() - 0.5) * 15;
    const y = (Math.random() - 0.5) * 15;
    const z = (Math.random() - 0.5) * 10;

    starPositions.push(x, y, z);
}

starGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(starPositions, 3)
);

const starMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.025
});

const stars = new THREE.Points(starGeometry, starMaterial);
scene.add(stars);

// Responsive Canvas
function resizeScene() {
    const width = container.clientWidth;
    const height = container.clientHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
}

resizeScene();
window.addEventListener("resize", resizeScene);

// Animation
function animate() {

let mouseX = 0;
let mouseY = 0;

window.addEventListener("pointermove", function(event) {
    mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
});

// Animation
function animate() {
    requestAnimationFrame(animate);

    sphere.rotation.y += 0.004;
    sphere.rotation.x += 0.002;

    ring.rotation.z += 0.003;

    stars.rotation.y += 0.0005;

    // Mouse Movement Effect
    sphere.position.x += (mouseX * 0.35 - sphere.position.x) * 0.04;
    sphere.position.y += (-mouseY * 0.35 - sphere.position.y) * 0.04;

    renderer.render(scene, camera);
}

animate();

    requestAnimationFrame(animate);

    sphere.rotation.y += 0.004;
    sphere.rotation.x += 0.002;

    ring.rotation.z += 0.003;

    stars.rotation.y += 0.0005;

    renderer.render(scene, camera);
}

animate();

// Contact Form Demo
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("userName").value;

        document.getElementById("formStatus").textContent =
            "Thank you, " + name + "! Form test successful.";

        contactForm.reset();
    });
}

// Scroll Reveal Animation

const revealSections = document.querySelectorAll(
    ".about, .projects, .contact"
);

revealSections.forEach(function(section) {
    section.classList.add("reveal");
});

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, {
    threshold: 0.15
});

revealSections.forEach(function(section) {
    observer.observe(section);
});

/* Navbar Scroll Effect */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function() {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

/* Loading Screen */

window.addEventListener("load", function() {
    const loader = document.getElementById("loader");

    setTimeout(function() {
        loader.classList.add("hide");
    }, 1000);
});
