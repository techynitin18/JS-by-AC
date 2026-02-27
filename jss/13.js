// Function - Block of code that performs a specific task

// console.log("hello");; //log is a function invoked with th ehlp of parenthesis
// console.log("abc".toUpperCase()); // toUpperCase is a function

// function myFunction(){ // func define
// console.log("Learning JS from Apna Collge"); 
// console.log("Learning CSS from HArry");
// }

// myFunction(); // func called 
// myFunction(); // func called 

//redundancy - repeat. func helps reduce redundancy

// function myFunction(msg){ //msg is a parameter ie input
// console.log(msg);
// }
// myFunction("I love JS"); // i love js is a argument

// use function to add no.

// function sum(x,y){
//     console.log(x+y);
// }

// function sum(x,y){ // func parameters are local variables, which are called in the scope or block of any function
//     s = x + y;
//     console.log("before return");
//     return s;
//      console.log("after return");
// }
// let val = sum(3,4);
// console.log(val);

// Arrow Func 

// const arrow = (a,b) => {
//     return a+b;
// };
// const printHello = () =>{
//     console.log("hello");
// };

//practice ques -

function countVowels(str) {
    let count=0;
    for (const char of str) {
        if (char === "a" ||
            char === "e" ||
            char === "i" ||
            char === "o" ||
            char === "u"
        ){
            count++;
        }}
    
return count;
        }
    
        //with for loop
// function countVowels(str) {
//     let count=0;
//     for (let i = 0; i < str.length; i++) {
//         if (str[i] === "a" ||
//             str[i] === "e" ||
//             str[i] === "i" ||
//             str[i] === "o" ||
//             str[i] === "u"
//         ){
//             count++;
//         }}
    
// return count;
//         }
    
//with arrow func

const countVow =(str)=>{
     let count=0;
    for (const char of str) {
        if (char === "a" ||
            char === "e" ||
            char === "i" ||
            char === "o" ||
            char === "u"
        ){
            count++;
        }}
    
return count;

}
