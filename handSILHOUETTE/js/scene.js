import { CONFIG } from "./config.js";
import { createCanvas } from "./utils.js";


export class Scene {


    constructor(){


        this.width =
        CONFIG.CANVAS_WIDTH;


        this.height =
        CONFIG.CANVAS_HEIGHT;



        /*
            Separate rendering layers.

            Background
              ↓
            Galaxy
              ↓
            Hand Mask
              ↓
            Particles
              ↓
            Glow
        */



        this.layers = {

            background:
            createCanvas(
                this.width,
                this.height
            ),



            galaxy:
            createCanvas(
                this.width,
                this.height
            ),



            hand:
            createCanvas(
                this.width,
                this.height
            ),



            particles:
            createCanvas(
                this.width,
                this.height
            ),



            glow:
            createCanvas(
                this.width,
                this.height
            )


        };



        this.contexts = {};


        Object.keys(this.layers)
        .forEach(
            key=>{


                this.contexts[key] =
                this.layers[key]
                .getContext(
                    "2d"
                );


            }
        );



        this.time = 0;



    }







    update(delta){


        this.time += delta;



    }







    clear(){


        Object.values(
            this.contexts
        )
        .forEach(
            ctx=>{


                ctx.clearRect(

                    0,
                    0,

                    this.width,
                    this.height

                );


            }
        );


    }








    composite(target){


        const ctx =
        target.getContext(
            "2d"
        );



        ctx.clearRect(

            0,
            0,

            this.width,
            this.height

        );



        Object.values(
            this.layers
        )
        .forEach(
            layer=>{


                ctx.drawImage(
                    layer,
                    0,
                    0
                );


            }
        );


    }








    getLayer(name){


        return {

            canvas:
            this.layers[name],


            ctx:
            this.contexts[name]


        };


    }



}