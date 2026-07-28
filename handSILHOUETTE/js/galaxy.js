import { CONFIG } from "./config.js";
import { randomRange } from "./utils.js";



export class Galaxy {


    constructor(width, height){


        this.width = width;

        this.height = height;



        this.stars = [];


        this.rotation = 0;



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
        CONFIG.GALAXY_SPEED;


    }









    render(ctx){



        ctx.save();



        ctx.translate(

            this.width / 2,

            this.height / 2

        );



        ctx.rotate(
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



                ctx.beginPath();



                ctx.fillStyle =
                `rgba(
                    255,
                    245,
                    220,
                    ${
                        star.brightness *
                        pulse
                    }
                )`;



                ctx.arc(

                    star.x,

                    star.y,

                    star.size,

                    0,

                    Math.PI * 2

                );



                ctx.fill();



            }
        );



        ctx.restore();



    }







}