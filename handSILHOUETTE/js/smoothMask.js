export class SmoothMask {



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







    process(imageData){


        const temp =
        document.createElement(
            "canvas"
        );


        temp.width =
        this.width;


        temp.height =
        this.height;



        const tempCtx =
        temp.getContext(
            "2d"
        );



        tempCtx.putImageData(

            imageData,

            0,

            0

        );



        /*
            Blur removes rough edges
        */


        this.ctx.clearRect(

            0,

            0,

            this.width,

            this.height

        );



        this.ctx.filter =
        "blur(6px)";



        this.ctx.drawImage(

            temp,

            0,

            0

        );



        this.ctx.filter =
        "none";




        /*
            Threshold creates
            clean binary mask
        */


        const smooth =
        this.ctx.getImageData(

            0,

            0,

            this.width,

            this.height

        );



        this.threshold(
            smooth
        );



        return smooth;



    }








    threshold(imageData){


        const data =
        imageData.data;



        for(
            let i=0;
            i<data.length;
            i+=4
        ){


            const alpha =
            data[i+3];



            if(
                alpha > 40
            ){


                data[i] = 255;

                data[i+1] = 255;

                data[i+2] = 255;

                data[i+3] = 255;



            }

            else{


                data[i+3] = 0;


            }


        }



    }








    getCanvas(){


        return this.canvas;


    }



}