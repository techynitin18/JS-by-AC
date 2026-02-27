//array methods-
 let foodItems = ["tomato","apple","banana"];
// foodItems.push("chips","frooti"); //push - add something at end
// console.log(foodItems);

// let deletedItem = foodItems.pop(); //pop - delete something from end and return
// console.log(foodItems);
// console.log("deleted", deletedItem);

console.log(foodItems);
console.log(foodItems.toString()); // toString - convert array into string 


let colddrinks = ["maaza","fanta","coca"];
console.log(foodItems.concat(colddrinks)); // join two string

// colddrinks.unshift("sprite"); //unshift - add something at strt
// console.log(colddrinks);

// let deleted = colddrinks.shift();//shift - delete something from strt
// console.log(colddrinks);

// console.log(colddrinks);
// console.log(colddrinks.slice(0,1)); // returns a piece of arrays

let arr = [1, 2, 3, 4, 5, 6];
// arr.splice(2,2,202,203);// delete and add or replace at index
// console.log(arr);

// add element
// arr.splice(2,0,202);
// console.log(arr);

arr.splice(4);
console.log(arr);