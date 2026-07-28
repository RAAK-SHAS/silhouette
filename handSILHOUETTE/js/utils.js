export function clamp(
    value,
    min,
    max
){

    return Math.max(
        min,
        Math.min(
            max,
            value
        )
    );

}





export function lerp(
    start,
    end,
    amount
){

    return start +
    (
        end - start
    )
    *
    amount;

}






export function distance(
    a,
    b
){

    const dx =
    a.x - b.x;


    const dy =
    a.y - b.y;



    return Math.sqrt(
        dx * dx +
        dy * dy
    );

}







export function mapRange(
    value,
    inMin,
    inMax,
    outMin,
    outMax
){

    return (
        (value - inMin)
        *
        (outMax - outMin)
        /
        (inMax - inMin)
    )
    +
    outMin;

}







export function smoothPoint(
    current,
    target,
    smoothing = 0.15
){

    return {

        x:
        lerp(
            current.x,
            target.x,
            smoothing
        ),


        y:
        lerp(
            current.y,
            target.y,
            smoothing
        )


    };

}







export function randomRange(
    min,
    max
){

    return Math.random()
    *
    (
        max - min
    )
    +
    min;

}







export function randomInt(
    min,
    max
){

    return Math.floor(
        randomRange(
            min,
            max + 1
        )
    );

}







export function createCanvas(
    width,
    height
){

    const canvas =
    document.createElement(
        "canvas"
    );


    canvas.width =
    width;


    canvas.height =
    height;


    return canvas;

}







export function resizeCanvas(
    canvas
){

    const rect =
    canvas.getBoundingClientRect();


    const ratio =
    window.devicePixelRatio || 1;



    canvas.width =
    rect.width *
    ratio;


    canvas.height =
    rect.height *
    ratio;



    const ctx =
    canvas.getContext(
        "2d"
    );


    ctx.scale(
        ratio,
        ratio
    );


}