import {
    Hands
}
from "https://cdn.jsdelivr.net/npm/@mediapipe/hands/hands.js";



export class HandTracker {



constructor(){


    this.hands = null;


    this.results = null;


    this.previousHands = [];



}







async initialize(){



    this.hands =
    new Hands({

        locateFile:(file)=>{


            return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;


        }


    });






    this.hands.setOptions({

        maxNumHands:1,


        modelComplexity:1,


        minDetectionConfidence:0.75,


        minTrackingConfidence:0.75


    });





    this.hands.onResults(
        (results)=>{


            this.results =
            results;


        }
    );



}









async detect(video){



    if(!this.hands)
        return;



    await this.hands.send({

        image:video

    });



}









getHands(){



    if(
        !this.results ||
        !this.results.multiHandLandmarks
    )
    return [];





    const raw =
    this.results.multiHandLandmarks[0];



    const smooth =
    this.smoothLandmarks(
        raw
    );



    return [
        smooth
    ];



}









smoothLandmarks(points){



    if(
        !this.previousHands.length
    ){


        this.previousHands =
        points;


        return points;


    }





    const smooth =
    [];




    for(
        let i=0;
        i<points.length;
        i++
    ){



        smooth.push({


            x:
            this.lerp(

                this.previousHands[i].x,

                points[i].x,

                0.35

            ),



            y:
            this.lerp(

                this.previousHands[i].y,

                points[i].y,

                0.35

            ),



            z:
            points[i].z



        });



    }





    this.previousHands =
    smooth;



    return smooth;


}








lerp(a,b,t){


    return a+(b-a)*t;


}



}