import { CONFIG } from "./config.js";


export class AnimationLoop {


    constructor(callback){


        this.callback = callback;


        this.running = false;


        this.lastTime = 0;


        this.fps = 0;


        this.frames = 0;


        this.fpsTime = 0;



    }







    start(){


        if(this.running)
            return;



        this.running = true;


        this.lastTime =
        performance.now();



        requestAnimationFrame(
            (time)=>
            this.loop(time)
        );


    }







    stop(){


        this.running = false;


    }







    loop(time){


        if(!this.running)
            return;



        const delta =
        time -
        this.lastTime;



        this.lastTime =
        time;



        this.calculateFPS(
            time
        );



        this.callback({

            delta,

            time,

            fps:this.fps

        });




        requestAnimationFrame(
            (nextTime)=>
            this.loop(nextTime)
        );



    }








    calculateFPS(time){


        this.frames++;



        if(
            time -
            this.fpsTime
            >=1000
        ){


            this.fps =
            this.frames;



            this.frames = 0;


            this.fpsTime =
            time;


            if(CONFIG.ENABLE_DEBUG){


                console.log(
                    "FPS:",
                    this.fps
                );


            }


        }


    }



}