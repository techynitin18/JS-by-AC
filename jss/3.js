// Data Types in JS:

// 7 Primitive data types - Number , String , Boolean . Undefined , Null , bigInt , Symbol

// let x = BigInt("3463");
// let y = Symbol("Hello !$");


// Non-primitive data types - collection of different varaible. like arrays , function ,etc .

// Objects : 
const student = {
    fullName : "Nitin Patel",
    age: 20,
    cgpa:9.1,
    isPass: true,
};
student.age = student.age+1;
 console.log(student.age); // or console.log(student["age"])
 console.log(typeof student["fullName"]);
