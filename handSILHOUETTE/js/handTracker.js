import { CONFIG } from "./config.js";

import {
    Hands
}
from "https://cdn.jsdelivr.net/npm/@mediapipe/hands/hands.js";

export class HandTracker {
    constructor(){
        this.hands = null;
        this.results = null;
        this.previousHands = [];
        this.initialized = false;
    }

    async initialize(){
        if(this.initialized){
            return;
        }

        this.hands =
        new Hands({
            locateFile:(file)=>{
                return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
            }
        });

        this.hands.setOptions({
            maxNumHands:
            CONFIG.MAX_HANDS,

            modelComplexity:1,

            minDetectionConfidence:
            CONFIG.MIN_DETECTION_CONFIDENCE,

            minTrackingConfidence:
            CONFIG.MIN_TRACKING_CONFIDENCE
        });

        this.hands.onResults(
            (results)=>{
                this.results =
                results;
            }
        );

        this.initialized = true;
    }

    async detect(video){
        if(
            !this.hands ||
            !video ||
            video.readyState < 2
        ){
            return;
        }

        await this.hands.send({
            image:video
        });
    }

    getHands(){
        const landmarks =
        this.results?.multiHandLandmarks;

        if(
            !Array.isArray(landmarks) ||
            landmarks.length === 0
        ){
            this.previousHands = [];
            return [];
        }

        return landmarks
        .filter(
            hand=>Array.isArray(hand) && hand.length >= 21
        )
        .map(
            (hand,index)=>this.smoothLandmarks(
                hand,
                index
            )
        );
    }

    smoothLandmarks(points,index){
        const previous =
        this.previousHands[index];

        if(!previous){
            this.previousHands[index] =
            points;

            return points;
        }

        const smooth =
        points.map(
            (point,pointIndex)=>({
                x:
                this.lerp(
                    previous[pointIndex].x,
                    point.x,
                    0.35
                ),

                y:
                this.lerp(
                    previous[pointIndex].y,
                    point.y,
                    0.35
                ),

                z:
                point.z
            })
        );

        this.previousHands[index] =
        smooth;

        this.previousHands =
        this.previousHands.slice(
            0,
            CONFIG.MAX_HANDS
        );

        return smooth;
    }

    lerp(a,b,t){
        return a+(b-a)*t;
    }
}
