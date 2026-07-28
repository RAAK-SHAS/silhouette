import { CONFIG } from "./config.js";
import { randomRange } from "./utils.js";


export class ParticleSystem {


    constructor(width, height){


        this.width = width;

        this.height = height;


        this.particles = [];


        this.createParticles();



    }







    createParticles(){


        for(
            let i = 0;
            i < CONFIG.PARTICLE_COUNT;
            i++
        ){


            this.particles.push({

                x:
                randomRange(
                    0,
                    this.width
                ),


                y:
                randomRange(
                    0,
                    this.height
                ),


                size:
                randomRange(
                    0.5,
                    3
                ),


                speed:
                randomRange(
                    0.2,
                    1
                ),


                angle:
                randomRange(
                    0,
                    Math.PI * 2
                ),


                opacity:
                randomRange(
                    0.2,
                    0.8
                )


            });



        }


    }







    update(){



        this.particles.forEach(
            particle=>{


                particle.x +=
                Math.cos(
                    particle.angle
                )
                *
                particle.speed
                *
                CONFIG.PARTICLE_SPEED;



                particle.y +=
                Math.sin(
                    particle.angle
                )
                *
                particle.speed
                *
                CONFIG.PARTICLE_SPEED;



                // wrap around screen


                if(
                    particle.x < 0
                )
                    particle.x =
                    this.width;



                if(
                    particle.x > this.width
                )
                    particle.x = 0;



                if(
                    particle.y < 0
                )
                    particle.y =
                    this.height;



                if(
                    particle.y > this.height
                )
                    particle.y = 0;



            }
        );



    }








    render(ctx){



        ctx.save();



        this.particles.forEach(
            particle=>{


                ctx.beginPath();



                ctx.fillStyle =
                `rgba(
                    255,
                    240,
                    210,
                    ${particle.opacity}
                )`;



                ctx.arc(

                    particle.x,

                    particle.y,

                    particle.size,

                    0,

                    Math.PI * 2

                );



                ctx.fill();



            }
        );



        ctx.restore();



    }








    emitFromHand(
        landmarks
    ){


        if(
            !landmarks ||
            landmarks.length < 21
        )
            return;



        const fingertips = [

            landmarks[4],   // thumb
            landmarks[8],   // index
            landmarks[12],  // middle
            landmarks[16],  // ring
            landmarks[20]   // pinky

        ];




        fingertips.forEach(
            finger=>{


                this.particles.push({

                    x:
                    finger.x *
                    this.width,


                    y:
                    finger.y *
                    this.height,


                    size:
                    randomRange(
                        1,
                        4
                    ),


                    speed:
                    randomRange(
                        0.5,
                        2
                    ),


                    angle:
                    randomRange(
                        0,
                        Math.PI * 2
                    ),


                    opacity:1


                });



            }
        );



        // keep memory controlled


        if(
            this.particles.length >
            CONFIG.PARTICLE_COUNT * 3
        ){


            this.particles.splice(

                0,

                this.particles.length -
                CONFIG.PARTICLE_COUNT * 3

            );


        }


    }



}