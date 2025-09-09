//program that takes speed of a car and rewards points
//declare variables and functions

function CheckSpeed (speed) {
const Speedlimit = 70;
const kmperpoint = 5;
 //The IF function
if(speed < Speedlimit) {
    console.log("OK");
} else {
    const point = Math.floor((speed-Speedlimit) /kmperpoint);
    if (point > 12) {
        console.log("license suspended");
    } else {
        console.log("points", point);
    }
}
}
CheckSpeed(60)