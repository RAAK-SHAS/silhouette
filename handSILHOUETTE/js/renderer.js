import { CONFIG } from "./config.js";

import { Galaxy } from "./galaxy.js";
import { ParticleSystem } from "./particles.js";

import { RealisticHandRenderer }
from "./realisticHandRenderer.js";

import { HandSegmentation }
from "./segmentation.js";

import { SmoothMask }
from "./smoothMask.js";

import { HandEffects }
from "./handEffects.js";

import { GestureController }
from "./gestureController.js";

import { ContourCorrection }
from "./contourCorrection.js";



export class Renderer {



constructor(canvas){


    this.canvas = canvas;


    this.ctx =
    canvas.getContext("2d");



    this.canvas.width =
    CONFIG.CANVAS_WIDTH;


    this.canvas.height =
    CONFIG.CANVAS_HEIGHT;




    /*
        Cosmic systems
    */


    this.galaxy =
    new Galaxy(

        this.canvas.width,

        this.canvas.height

    );




    this.particles =
    new ParticleSystem(

        this.canvas.width,

        this.canvas.height

    );






    /*
        AI systems
    */


    this.segmentation =
    new HandSegmentation(

        this.canvas.width,

        this.canvas.height

    );




    this.smoothMask =
    new SmoothMask(

        this.canvas.width,

        this.canvas.height

    );





    this.contour =
    new ContourCorrection(

        this.canvas.width,

        this.canvas.height

    );







    /*
        Rendering systems
    */


    this.handRenderer =
    new RealisticHandRenderer(

        this.canvas.width,

        this.canvas.height

    );





    this.effects =
    new HandEffects(

        this.canvas.width,

        this.canvas.height

    );





    this.gesture =
    new GestureController();





    this.currentMask =
    null;



}









async initialize(){


    await this.segmentation.initialize();


}









render(hands,video){



    this.clear();



    this.drawBackground();





    /*
        Generate AI hand mask
    */


    const canSegment =
    video &&
    video.readyState >= 2;


    const mask =
    canSegment
    ? this.segmentation.processFrame(

        video

    )
    : null;





    if(mask){



        let smoothMask =

        this.smoothMask.process(

            mask

        );





        /*
            Combine:

            AI pixels
                  +
            Hand landmarks

        */


        if(
            hands &&
            hands.length > 0
        ){



            this.currentMask =

            this.contour.apply(

                smoothMask,

                hands[0]

            );


        }

        else{


            this.currentMask =
            smoothMask;


        }



    }









    /*
        Update galaxy
    */


    this.galaxy.update();



    this.galaxy.render(

        this.ctx

    );









    /*
        Hand detected
    */


    if(

        hands &&

        hands.length > 0

    ){



        const hand =
        hands[0];






        /*
            Gesture control

        */


        this.gesture.update(

            hand

        );







        /*
            Finger movement effects

        */


        this.effects.update(

            hand,

            this.gesture.getVelocity()

        );







        /*
            Render realistic hand

        */


        if(

            this.currentMask

        ){



            this.handRenderer.render(

                this.ctx,

                this.currentMask,

                this.galaxy.getCanvas(),

                {

                    center:

                    hand[9]

                }

            );


        }








        /*
            Palm energy glow

        */


        this.effects.drawPalmCore(

            this.ctx,

            hand

        );







        /*
            Particle trails

        */


        this.effects.render(

            this.ctx

        );



    }





}









clear(){



    this.ctx.clearRect(

        0,

        0,

        this.canvas.width,

        this.canvas.height

    );



}









drawBackground(){



    const gradient =

    this.ctx.createRadialGradient(

        this.canvas.width / 2,

        this.canvas.height / 2,

        20,

        this.canvas.width / 2,

        this.canvas.height / 2,

        500

    );





    gradient.addColorStop(

        0,

        "#24184d"

    );





    gradient.addColorStop(

        1,

        "#020206"

    );






    this.ctx.fillStyle =

    gradient;





    this.ctx.fillRect(

        0,

        0,

        this.canvas.width,

        this.canvas.height

    );



}




}