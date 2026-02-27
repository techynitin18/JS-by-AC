//Array- collection of elements or called object but here is not key here is index

// let marks = [34,43,43,67,67];
// console.log(marks);
// console.log(marks.length);
// console.log(typeof[marks]);
// console.log(marks[4]);

// array = mutable- can be changed
// strings = immutable - cannot be changed

// let str = "hello";
// // str[0] = "y"; // since immutable
// // console.log(str);

// Loops with the arrays -
//for-
// for(i=0; i<marks.length; i++){
//     console.log(i);
// }

// for of-
// let marks = [34,43,43,67,67];
// for(let mark of marks){
//     console.log(mark);
// }

// let cities =["nitin","ankush","nitya","neha"];

// for(let city of cities){
//     console.log(city.toUpperCase());
// }

//practice question-

//calculating avg -
let marks = [53, 54, 45, 65, 46];

let sum  = 0;
for(let val of marks){
    sum +=val; // sum = sum + val
}
let avg = sum/marks.length;
console.log(avg);

//applying 10% offer - 10/100 = 1/10
let items = [250, 645, 300, 900, 50];

// let i = 0;
// for(let val of items){
//     let offer = val/10;
//     items[i] = items[i] - offer;
//     console.log(`value after offer = ${items[i]}`);
//     i++;
// }

let i=0;
for (let i=0; i<items.length; i++){
    let offer = items[i]/10;
    items[i] -= offer; // items[i] = items[i] - offer
}
console.log(items);
