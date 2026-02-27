// practice 1
// for(let num =0; num<=100; num++){
//     if(num%2 !== 0){
//         console.log("num =",num);
//     }
// }

// practice 2
let gameNum = 4;
let userNum = prompt("Guess the number : ");

while(userNum != gameNum){ // since we used the number(4) not the string("4") ,so we used !=.
    userNum = prompt("You guess the wrong number. Guess again");
}
console.log("Congratulation , you guess the corect the number ");