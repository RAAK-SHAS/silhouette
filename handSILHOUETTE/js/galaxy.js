import { CONFIG } from "./config.js";
import { randomRange } from "./utils.js";



export class Galaxy {


    constructor(width, height){


        this.width = width;

        this.height = height;



        this.stars = [];


        this.rotation = 0;


        this.canvas =
        document.createElement(
            "canvas"
        );


        this.canvas.width =
        width;


        this.canvas.height =
        height;


        this.ctx =
        this.canvas.getContext(
            "2d"
        );



        this.createGalaxy();



    }







    createGalaxy(){


        const arms = 5;


        const radius =
        Math.min(
            this.width,
            this.height
        )
        *
        0.45;



        for(
            let i = 0;
            i < CONFIG.STAR_COUNT;
            i++
        ){


            const distance =
            Math.pow(
                Math.random(),
                0.65
            )
            *
            radius;



            const arm =
            i % arms;



            const angle =
            (
                arm /
                arms *
                Math.PI *
                2
            )
            +
            distance *
            0.015;



            const spread =
            randomRange(
                -0.6,
                0.6
            );



            this.stars.push({


                x:
                Math.cos(
                    angle + spread
                )
                *
                distance,


                y:
                Math.sin(
                    angle + spread
                )
                *
                distance,


                size:
                randomRange(
                    0.5,
                    2.5
                ),


                brightness:
                randomRange(
                    0.3,
                    1
                ),


                twinkle:
                randomRange(
                    0,
                    Math.PI * 2
                )


            });



        }


    }









    update(){


        this.rotation +=
        CONFIG.GALAXY_ROTATION_SPEED;


    }









    render(ctx){



        const galaxyCtx =
        this.ctx;


        galaxyCtx.clearRect(

            0,

            0,

            this.width,

            this.height

        );


        galaxyCtx.save();



        galaxyCtx.translate(

            this.width / 2,

            this.height / 2

        );



        galaxyCtx.rotate(
            this.rotation
        );





        this.stars.forEach(
            star=>{


                const pulse =
                (
                    Math.sin(
                        performance.now()
                        *
                        0.002
                        +
                        star.twinkle
                    )
                    *
                    0.3
                )
                +
                0.7;



                galaxyCtx.beginPath();



                galaxyCtx.fillStyle =
                `rgba(
                    255,
                    245,
                    220,
                    ${
                        star.brightness *
                        pulse
                    }
                )`;



                galaxyCtx.arc(

                    star.x,

                    star.y,

                    star.size,

                    0,

                    Math.PI * 2

                );



                galaxyCtx.fill();



            }
        );



        galaxyCtx.restore();


        if(ctx){


            ctx.drawImage(

                this.canvas,

                0,

                0

            );


        }



    }







    getCanvas(){


        return this.canvas;


    }



}
