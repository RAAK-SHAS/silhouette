import { FilesetResolver, ImageSegmenter } 
from "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14";



export class HandSegmentation {


    constructor(width,height){


        this.width = width;

        this.height = height;


        this.segmenter = null;


        this.canvas =
        document.createElement("canvas");


        this.canvas.width =
        width;


        this.canvas.height =
        height;



        this.ctx =
        this.canvas.getContext("2d");


        this.ready = false;


    }







    async initialize(){



        const vision =
        await FilesetResolver
        .forVisionTasks(

        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm"

        );




        this.segmenter =
        await ImageSegmenter
        .createFromOptions(

            vision,

            {


                baseOptions:{


                    modelAssetPath:

                    "https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float32/1/selfie_segmenter.tflite"

                },


                runningMode:
                "VIDEO",



                outputCategoryMask:
                true



            }

        );



        this.ready = true;


        console.log(
            "Segmentation AI loaded"
        );


    }









    processFrame(video){



        if(
            !this.ready
        )
        return null;





        const result =
        this.segmenter.segmentForVideo(

            video,

            performance.now()

        );



        if(
            !result.categoryMask
        )
        return null;





        const mask =
        result.categoryMask;



        const image =
        new ImageData(

            this.width,

            this.height

        );





        const data =
        mask.getAsUint8Array();





        for(
            let i=0;
            i<data.length;
            i++
        ){



            const index =
            i * 4;




            if(
                data[i] > 0
            ){



                image.data[index]=255;

                image.data[index+1]=255;

                image.data[index+2]=255;

                image.data[index+3]=255;



            }

            else{


                image.data[index+3]=0;


            }



        }




        return image;


    }



}