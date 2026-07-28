import { CONFIG } from "./config.js";



export class RealisticHandRenderer {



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


    }









    render(
        ctx,
        mask,
        galaxyCanvas,
        handInfo
    ){


        this.ctx.clearRect(

            0,

            0,

            this.width,

            this.height

        );




        /*
            1. Galaxy inside hand
        */



        this.ctx.save();



        this.ctx.drawImage(

            galaxyCanvas,

            0,

            0

        );



        this.ctx.globalCompositeOperation =
        "destination-in";



        this.ctx.putImageData(

            mask,

            0,

            0

        );



        this.ctx.restore();







        /*
            2. Soft cosmic glow
        */



        this.drawGlow();



        /*
            3. Depth lighting
        */



        if(handInfo){


            this.drawPalmLight(
                handInfo
            );


        }





        ctx.drawImage(

            this.canvas,

            0,

            0

        );



    }









    drawGlow(){



        const glow =
        document.createElement(
            "canvas"
        );



        glow.width =
        this.width;


        glow.height =
        this.height;



        const gctx =
        glow.getContext(
            "2d"
        );



        gctx.drawImage(

            this.canvas,

            0,

            0

        );



        gctx.shadowColor =
        CONFIG.HAND_GLOW_COLOR;



        gctx.shadowBlur =
        40;



        gctx.globalCompositeOperation =
        "source-atop";



        gctx.fillStyle =
        "rgba(255,210,120,0.25)";



        gctx.fillRect(

            0,

            0,

            this.width,

            this.height

        );



        this.ctx.drawImage(

            glow,

            0,

            0

        );



    }









    drawPalmLight(info){



        const x =
        info.center.x *
        this.width;



        const y =
        info.center.y *
        this.height;



        const gradient =
        this.ctx.createRadialGradient(

            x,

            y,

            10,

            x,

            y,

            120

        );



        gradient.addColorStop(

            0,

            "rgba(255,245,200,0.4)"

        );


        gradient.addColorStop(

            1,

            "rgba(255,200,100,0)"

        );



        this.ctx.fillStyle =
        gradient;



        this.ctx.beginPath();



        this.ctx.arc(

            x,

            y,

            120,

            0,

            Math.PI*2

        );



        this.ctx.fill();



    }






    getCanvas(){


        return this.canvas;


    }



}