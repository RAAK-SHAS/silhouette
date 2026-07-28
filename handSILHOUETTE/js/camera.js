export class CameraController {


    constructor(video){


        this.video = video;

        this.stream = null;


    }





    async start(){


        this.stream =
        await navigator.mediaDevices
        .getUserMedia({

            video:{

                width:{
                    ideal:640
                },

                height:{
                    ideal:640
                },


                facingMode:"user"


            },


            audio:false


        });



        this.video.srcObject =
        this.stream;



        return new Promise(
            resolve=>{


                this.video.onloadedmetadata =
                ()=>{


                    this.video.play();


                    resolve();


                };


            }
        );


    }







    stop(){


        if(!this.stream)
            return;



        this.stream
        .getTracks()
        .forEach(
            track=>track.stop()
        );


    }





    isRunning(){


        return !!this.stream;


    }


}