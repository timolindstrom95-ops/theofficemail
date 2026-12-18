import * as THREE from 'three';

export default class ScreenCanvas {
    constructor(screen, scene) {
        this.screen = screen
        this.scene = scene
        this.init()
    }

    init() {
        const postitTextCanvas = document.createElement("canvas");
        postitTextCanvas.width = 1000;
        postitTextCanvas.height = 1000;

        const ctx = postitTextCanvas.getContext("2d");

        const textTexture = new THREE.CanvasTexture(postitTextCanvas);

        document.body.appendChild(postitTextCanvas);

        // textTexture.wrapS = textTexture.wrapT = THREE.RepeatWrapping;
        // textTexture.offset.set(0.25, 0.25);
        this.screen.material.map = textTexture
        this.screen.material.side = THREE.DoubleSide

        textTexture.flipY = false; // or true, depending on your UV convention
        textTexture.needsUpdate = true;

        // this.screen.position.y += 5

        // this.screen.material.offset.x += 0.1
        // this.screen.material.offset.y += 0.1

        console.log(this.screen)

        // const textPlane = new THREE.Mesh(
        //     new THREE.PlaneGeometry(10, 10),
        //     new THREE.MeshBasicMaterial({
        //         color: 0xff0000,
        //         map: textTexture,
        //         transparent: false,
        //         side: THREE.DoubleSide,
        //     })
        // );

        // this.scene.add(textPlane);
        // textPlane.position.set(0.5, 10, 20);
        // textPlane.rotateY(Math.PI / 2);
        let typedText = "";

        function updateText() {
            ctx.clearRect(0, 0, postitTextCanvas.width, postitTextCanvas.height);
            ctx.fillStyle = "white";
            ctx.font = "40px Arial";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            ctx.fillText(
                typedText,
                postitTextCanvas.width / 2,
                postitTextCanvas.height / 2
            );

            textTexture.needsUpdate = true;
        }

        window.addEventListener("keydown", (e) => {
            console.log(e.key);
            typedText += e.key;
            updateText();
        });

    }
}