import { lerp } from "./utils.js";


export class GestureController {


    constructor(){


        this.currentScale = 1;


        this.targetScale = 1;


        this.energy = 0;


        this.previousCenter = null;


        this.velocity = 0;


    }







    update(hand){


        if(!hand)
            return;



        const gesture =
        this.detectGesture(hand);



        if(
            gesture === "open"
        ){

            this.targetScale = 1.25;

            this.energy = 0.8;


        }


        else if(
            gesture === "closed"
        ){

            this.targetScale = 0.75;

            this.energy = 1;


        }


        else{


            this.targetScale = 1;

            this.energy = 0.3;


        }




        const center =
        hand[9];



        if(
            this.previousCenter
        ){


            const dx =
            center.x -
            this.previousCenter.x;



            const dy =
            center.y -
            this.previousCenter.y;



            this.velocity =
            Math.sqrt(
                dx*dx +
                dy*dy
            );


        }



        this.previousCenter =
        center;



        this.currentScale =
        lerp(

            this.currentScale,

            this.targetScale,

            0.08

        );


    }









    detectGesture(hand){



        const fingers = [

            [8,6],

            [12,10],

            [16,14],

            [20,18]

        ];



        let extended = 0;



        fingers.forEach(
            finger=>{


                if(
                    hand[finger[0]].y <
                    hand[finger[1]].y
                ){

                    extended++;

                }


            }
        );



        if(
            extended >= 3
        )
            return "open";



        if(
            extended === 0
        )
            return "closed";



        return "neutral";


    }







    getScale(){


        return this.currentScale;


    }







    getEnergy(){


        return this.energy;


    }







    getVelocity(){


        return this.velocity;


    }



}