
//program that prompts user to input student marks

//give input prompt
function studentgrade(marks){
//check inputs
if (marks < 0 && marks > 100){
    console.log("ERROR: Invalid input, please enter a number between 0 and 100.");
}
if (marks > 79) {
    console.log("Grade: A");
} else if (marks >= 60) {
    console.log("Grade: B");
} else if (marks >= 49) {
    console.log("Grade: C");
} else if (marks >= 40) {
    console.log("Grade: D");
} else {
    console.log("Grade: E");
}
//output correct grade
console.log("studentgrade(grade");
}
console.log(studentgrade(41));
