import { CONFIG } from "./config.js";



export class HandMask {


    constructor(width,height){


        this.width = width;

        this.height = height;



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



        this.smoothPoints = [];

    }






    clear(){


        this.ctx.clearRect(

            0,
            0,

            this.width,
            this.height

        );


    }







    createMask(hands){



        this.clear();



        if(
            !hands ||
            hands.length === 0
        )
            return this.canvas;




        const ctx =
        this.ctx;



        ctx.fillStyle =
        "#ffffff";



        hands.forEach(
            landmarks=>{


                const points =
                landmarks.map(
                    point=>({

                        x:
                        point.x *
                        this.width,


                        y:
                        point.y *
                        this.height


                    })
                );



                this.drawHandShape(
                    points
                );


            }
        );



        return this.canvas;



    }









    drawHandShape(points){



        const ctx =
        this.ctx;



        ctx.save();



        ctx.beginPath();



        /*
            Palm area

            These points roughly create
            the hand body.

            Later this will be replaced
            with AI segmentation.
        */



        const palm = [

            points[0],

            points[5],

            points[9],

            points[13],

            points[17]

        ];



        ctx.moveTo(
            palm[0].x,
            palm[0].y
        );



        for(
            let i=1;
            i<palm.length;
            i++
        ){


            ctx.lineTo(

                palm[i].x,

                palm[i].y

            );


        }



        ctx.closePath();


        ctx.fill();







        /*
            Finger capsules

            This creates a temporary
            smooth mask.

            Later replaced by
            segmentation model.
        */



        const fingers = [

            [1,2,3,4],

            [5,6,7,8],

            [9,10,11,12],

            [13,14,15,16],

            [17,18,19,20]

        ];





        fingers.forEach(
            finger=>{


                for(
                    let i=0;
                    i<finger.length-1;
                    i++
                ){


                    const a =
                    points[finger[i]];


                    const b =
                    points[finger[i+1]];



                    this.drawLineCapsule(

                        a,

                        b,

                        18

                    );


                }


            }
        );



        ctx.restore();


    }








    drawLineCapsule(
        a,
        b,
        radius
    ){


        const ctx =
        this.ctx;



        const dx =
        b.x-a.x;


        const dy =
        b.y-a.y;



        const angle =
        Math.atan2(
            dy,
            dx
        );



        const length =
        Math.sqrt(
            dx*dx+
            dy*dy
        );



        ctx.save();



        ctx.translate(
            a.x,
            a.y
        );


        ctx.rotate(
            angle
        );



        ctx.beginPath();


        ctx.roundRect(

            0,

            -radius/2,

            length,

            radius,

            radius/2

        );



        ctx.fill();



        ctx.restore();



    }







    applyGlow(ctx){


        ctx.shadowColor =
        CONFIG.HAND_GLOW_COLOR;


        ctx.shadowBlur =
        CONFIG.HAND_GLOW_POWER;


    }



}