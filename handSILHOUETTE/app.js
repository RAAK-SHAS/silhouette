import { CameraController } from "./js/camera.js";
import { HandTracker } from "./js/handTracker.js";
import { Renderer } from "./js/renderer.js";

class CosmicHandApp {
    constructor(){
        this.video =
        document.getElementById(
            "cameraInput"
        );

        this.canvas =
        document.getElementById(
            "cosmicCanvas"
        );

        this.button =
        document.getElementById(
            "startButton"
        );

        this.status =
        document.getElementById(
            "status"
        );

        this.camera =
        new CameraController(
            this.video
        );

        this.tracker =
        new HandTracker();

        this.renderer =
        new Renderer(
            this.canvas
        );

        this.running = false;
        this.initialized = false;
        this.animationFrame = null;

        this.setup();
    }

    setup(){
        this.button.addEventListener(
            "click",
            ()=>this.start()
        );
    }

    async start(){
        if(this.running){
            return;
        }

        this.button.disabled = true;

        try{
            this.updateStatus(
                "Starting camera..."
            );

            await this.camera.start();

            if(!this.initialized){
                this.updateStatus(
                    "Loading hand AI..."
                );

                await this.tracker.initialize();

                this.updateStatus(
                    "Loading segmentation AI..."
                );

                await this.renderer.initialize();

                this.initialized = true;
            }

            this.running = true;

            this.button.innerText =
            "Cosmic Hand Active";

            this.updateStatus(
                "Move your hand into the frame..."
            );

            this.loop();
        }
        catch(error){
            console.error(error);

            this.running = false;
            this.button.disabled = false;

            this.updateStatus(
                "Camera or AI loading failed. Please allow camera access and refresh."
            );
        }
    }

    async loop(){
        if(!this.running){
            return;
        }

        try{
            await this.tracker.detect(
                this.video
            );

            const hands =
            this.tracker.getHands();

            this.renderer.render(
                hands,
                this.video
            );

            this.updateStatus(
                hands.length > 0
                ? "Hand detected — holding the universe."
                : "Move your hand into the frame..."
            );
        }
        catch(error){
            console.error(error);

            this.updateStatus(
                "Tracking hiccup detected — recovering..."
            );
        }
        finally{
            this.animationFrame =
            requestAnimationFrame(
                ()=>this.loop()
            );
        }
    }

    updateStatus(text){
        this.status.innerText =
        text;
    }
}

window.addEventListener(
    "DOMContentLoaded",
    ()=>{
        new CosmicHandApp();
    }
);
