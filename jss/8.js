// LOOPS-
//for -
// print 1 to  5-
// for(let i=1; i<=5; i++){
//     console.log("nitin");
// }

// calculate sum of 1 to 5 -
// let sum=0;
// for (let i=1; i<=5; i++){
//     sum = sum + i;
// }
// console.log("sum = ",sum);

//infinite loops -
// for(let i=1; i>=0; i++){
//     console.log("i = " , i);
// }

//while -
//  let i = 1;
//  while (i<=5){
//     console.log("i=",i);
//     i++;
//  }

//do while -

// let i = 30;
// do{
// console.log("nitin");
// i++;}
// while (i <= 10);

//for of loop (string and array)

// let str = "ShraddhA";
// let size=0;
// for(let i of str){
//     console.log("i=",i);
//     size++;
// }

// console.log("string size =", size );


//for-in loop (object)

let student = {
    name: "NITIN PATEL",
    age :20,
    cgpa:9,
};

for (let key in student){
    console.log("key=", key, "Value =", student[key]);
}
