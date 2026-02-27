// forEach loop in arrays - for normal calculation 

// arr.forEach(callBackFunction) 
// callbackfunction is a func to execute for each element in an Array, it is passed as an argument to another func 

let arr = ["nitin","ankush"];
// arr.forEach(function printVal(val){
// console.log(val);
// });

// arr.forEach((val, idx, arr) => {
//     console.log(val.toUpperCase(), idx, arr);
// });

// forEach loop is a higher order function or method which either take another func as parameter or return other func as parameter.

//practice ques

let nums = [5,3,7,8];
// nums.forEach((num) => {
//     console.log(num*num);
// })

// map method - used to create new array using values
// nums.map((val) =>{
//     console.log(val);
// });

let newArr = nums.map((val)=>{
return val*val;
});
console.log(newArr);

//Filter - used to create a new array of elements that give true for a condition or filter 

let arr2 = [1,2,3,4,5,6,7,8];

let evenArr2 = arr2.filter((val)=>{
    return val % 2 === 0;
})

// reduce method - performs some operation and reduce the array to a single value.

let arr3 = [2,3,4,5];

// const output = arr3.reduce((res ,curr)=>{
// return res+curr;
// }//res=2, curr=3 then res=2+3=5, curr=4 then res 5+4=9, curr=5 then return 14
// );
// console.log(output);

const output = arr3.reduce((res ,curr)=>{
return res>curr ? res : curr;
}//res=2, curr=3 then res=2+3=5, curr=4 then res 5+4=9, curr=5 then return 14
);
console.log(output);

//practice 

let n = prompt("enter a number :");

let arr4 = [];

for (let i = 1; i<n; i++){
    arr4[i-1] = i;
}
console.log(arr4);

let sum = arr4.reduce((res,curr)=>{
    return res+curr;
})
console.log(sum);

let factorial = arr4.reduce((res,curr)=>{
    return res*curr;
})
console.log(factorial);