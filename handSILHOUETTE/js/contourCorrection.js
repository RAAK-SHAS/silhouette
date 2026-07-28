export class ContourCorrection {


constructor(width,height){


    this.width = width;

    this.height = height;


}








apply(mask,hand){


    if(
        !mask ||
        !hand
    )
    return mask;



    const corrected =
    new ImageData(

        this.width,

        this.height

    );



    const source =
    mask.data;



    const output =
    corrected.data;





    // Copy original mask

    for(
        let i=0;
        i<source.length;
        i++
    ){

        output[i] =
        source[i];

    }






    /*
       Strengthen areas around
       actual hand landmarks
    */



    hand.forEach(point=>{


        const x =
        Math.floor(
            point.x *
            this.width
        );


        const y =
        Math.floor(
            point.y *
            this.height
        );



        this.paintCircle(

            output,

            x,

            y,

            18

        );



    });




    return corrected;


}









paintCircle(data,x,y,r){



    for(
        let yy=-r;
        yy<=r;
        yy++
    ){



        for(
            let xx=-r;
            xx<=r;
            xx++
        ){



            if(
                xx*xx+
                yy*yy
                <=
                r*r
            ){



                const px =
                x+xx;



                const py =
                y+yy;



                if(
                    px<0 ||
                    py<0 ||
                    px>=this.width ||
                    py>=this.height
                )
                continue;



                const index =
                (
                    py *
                    this.width +
                    px
                ) * 4;



                data[index]=255;

                data[index+1]=255;

                data[index+2]=255;

                data[index+3]=255;



            }


        }


    }


}



}