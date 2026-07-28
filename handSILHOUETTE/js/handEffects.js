import { CONFIG } from "./config.js";
import { randomRange } from "./utils.js";



export class HandEffects {


    constructor(width,height){


        this.width = width;

        this.height = height;


        this.trails = [];


    }








    update(hand,velocity){



        if(
            !hand
        )
            return;



        const fingertips = [

            hand[4],
            hand[8],
            hand[12],
            hand[16],
            hand[20]

        ];



        fingertips.forEach(
            point=>{


                this.trails.push({

                    x:
                    point.x *
                    this.width,


                    y:
                    point.y *
                    this.height,


                    size:
                    randomRange(
                        2,
                        5
                    ),


                    life:1,


                    speed:
                    velocity *
                    20


                });



            }
        );



        this.updateTrails();


    }









    updateTrails(){



        this.trails.forEach(
            particle=>{


                particle.life -= 0.02;


                particle.y -=
                particle.speed *
                0.01;


            }
        );



        this.trails =
        this.trails.filter(
            p=>
            p.life > 0
        );



    }









    render(ctx){



        ctx.save();



        this.trails.forEach(
            particle=>{


                ctx.beginPath();



                ctx.shadowColor =
                CONFIG.HAND_GLOW_COLOR;



                ctx.shadowBlur =
                20;



                ctx.fillStyle =
                `rgba(
                    255,
                    220,
                    150,
                    ${particle.life}
                )`;



                ctx.arc(

                    particle.x,

                    particle.y,

                    particle.size,

                    0,

                    Math.PI*2

                );



                ctx.fill();



            }
        );



        ctx.restore();



    }








    drawPalmCore(
        ctx,
        hand
    ){



        if(
            !hand
        )
            return;



        const palm =
        hand[9];



        const x =
        palm.x *
        this.width;



        const y =
        palm.y *
        this.height;




        const gradient =
        ctx.createRadialGradient(

            x,

            y,

            5,

            x,

            y,

            100

        );



        gradient.addColorStop(

            0,

            "rgba(255,240,180,0.8)"

        );



        gradient.addColorStop(

            1,

            "rgba(255,200,100,0)"

        );



        ctx.fillStyle =
        gradient;



        ctx.beginPath();



        ctx.arc(

            x,

            y,

            100,

            0,

            Math.PI*2

        );



        ctx.fill();



    }



}