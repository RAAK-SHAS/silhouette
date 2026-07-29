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

        this.handCount =
        document.getElementById(
            "handCount"
        );

        this.fpsCount =
        document.getElementById(
            "fpsCount"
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
        this.lastFrameTime = performance.now();
        this.frameSamples = [];

        this.setup();
    }

    setup(){
        this.button.addEventListener(
            "click",
            ()=>this.toggle()
        );

        window.addEventListener(
            "beforeunload",
            ()=>this.stop()
        );
    }

    async toggle(){
        if(this.running){
            this.stop();
            return;
        }

        await this.start();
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
            this.lastFrameTime = performance.now();
            this.frameSamples = [];

            this.button.disabled = false;
            this.button.innerText =
            "Pause Experience";
            this.button.classList.add(
                "is-active"
            );

            this.updateStatus(
                "Move your hand into the frame..."
            );

            this.loop();
        }
        catch(error){
            console.error(error);

            this.running = false;
            this.button.disabled = false;
            this.button.innerText =
            "Begin Experience";
            this.button.classList.remove(
                "is-active"
            );

            this.updateStatus(
                "Camera or AI loading failed. Please allow camera access and refresh."
            );
        }
    }

    stop(){
        if(this.animationFrame){
            cancelAnimationFrame(
                this.animationFrame
            );
        }

        this.running = false;
        this.animationFrame = null;
        this.camera.stop();
        this.updateMetrics(
            0,
            0
        );

        this.button.disabled = false;
        this.button.innerText =
        "Begin Experience";
        this.button.classList.remove(
            "is-active"
        );

        this.updateStatus(
            "Camera is offline"
        );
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

            this.updateMetrics(
                hands.length,
                this.measureFPS()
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

    measureFPS(){
        const now =
        performance.now();

        const delta =
        now - this.lastFrameTime;

        this.lastFrameTime =
        now;

        if(delta <= 0){
            return 0;
        }

        this.frameSamples.push(
            1000 / delta
        );

        if(this.frameSamples.length > 20){
            this.frameSamples.shift();
        }

        const average =
        this.frameSamples.reduce(
            (sum,value)=>sum+value,
            0
        ) / this.frameSamples.length;

        return Math.round(
            average
        );
    }

    updateMetrics(hands,fps){
        this.handCount.innerText =
        hands;

        this.fpsCount.innerText =
        fps;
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
