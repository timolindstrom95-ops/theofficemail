   // frontend/script.js
      import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x222222);

const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.set(0, 12, 50);
camera.lookAt(0, 8, -40);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// lumières
scene.add(new THREE.AmbientLight(0xffffff, 1.5));
const light = new THREE.DirectionalLight(0xffffff, 2);
light.position.set(20, 80, 30);
scene.add(light);

const pickableMeshes = [];


// modèle blender
const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath(
  "https://www.gstatic.com/draco/versioned/decoders/1.5.6/",
)
const loader = new GLTFLoader()
loader.setDRACOLoader(dracoLoader)
loader.load("public/models/the office.glb", (gltf) => {
    const root = gltf.scene
    scene.add(root);


    gltf.scene.traverse((obj) => {
        console.log(obj.name, obj.position);
    });

    root.traverse((child) => {
      if (child.isMesh) {
        child.material = child.material.clone();
        pickableMeshes.push(child);
      }
  });
});

function animate() {
    renderer.render(scene, camera);
}
renderer.setAnimationLoop(animate);


   // Create a WebSocket connection to the server
   const socket = new WebSocket("ws://localhost:8080");

   // Display connection status
   socket.onopen = () => {
     console.log("Connected to the WebSocket server");
   };

   // Handle incoming messages from the server
   socket.onmessage = (event) => {
     const messageDiv = document.getElementById("messages");
     const newMessage = document.createElement("p");
     newMessage.textContent = event.data.toString();
     messageDiv.appendChild(newMessage);
   };

   // Handle connection closure
   socket.onclose = () => {
     console.log("Disconnected from the WebSocket server");
   };

   // Send a message to the server
   function sendMessage() {
     const usernameInput = document.getElementById("username");
     const messageInput = document.getElementById("messageInput");
     console.log(messageInput.value)
     const message = messageInput.value;
     const username = usernameInput.value;
     if (message) {
       socket.send(`${username}: ${message}`);
       messageInput.value = "";
     }
   }

   const submitInput = document.getElementById("submit");
   submitInput.addEventListener("click" , sendMessage)
