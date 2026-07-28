import { CameraController } from "./js/camera.js";
import { HandTracker } from "./js/handTracker.js";
import { Renderer } from "./js/renderer.js";




class CosmicHandApp {



constructor(){



this.video =
document.getElementById(
"cameraInput"
);



this.canvas =
document.getElementById(
"cosmicCanvas"
);



this.button =
document.getElementById(
"startButton"
);



this.status =
document.getElementById(
"status"
);





this.camera =
new CameraController(
this.video
);



this.tracker =
new HandTracker();



this.renderer =
new Renderer(
this.canvas
);



this.running =
false;



this.setup();



}








setup(){



this.button.addEventListener(

"click",

()=>this.start()

);



}









async start(){



if(this.running)
return;




try{


this.updateStatus(
"Starting camera..."
);



await this.camera.start();




this.updateStatus(
"Loading hand AI..."
);



await this.tracker.initialize();



await this.renderer.initialize();




this.running =
true;



this.button.innerText =
"Cosmic Hand Active";



this.updateStatus(
"Move your hand..."
);



this.loop();



}

catch(error){


console.error(error);



this.updateStatus(

"Camera or AI loading failed"

);



}



}









async loop(){



if(!this.running)
return;



await this.tracker.detect(

this.video

);



const hands =
this.tracker.getHands();



this.renderer.render(

hands,

this.video

);



requestAnimationFrame(

()=>this.loop()

);



}








updateStatus(text){


this.status.innerText =
text;


}




}







window.addEventListener(

"DOMContentLoaded",

()=>{


new CosmicHandApp();


}

);