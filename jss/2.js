
//Variable Declaration in JS;


// there are three words used to declare a variable - var, let and const.
// var was used till 2015 but in 2015 ES6 or ECMaScript6 came which introduced new rules, from that let and const being used.

// var can be redeclared. it is a global scope variable.
// var age = 45
// var age =34;
// var age= 54; 
// console.log(age); // 54 will print 

// let cannot be redeclared but can be updated.it is a block scope variable

let age = 65;
age = 67;
age = 57; 
console.log(age);

// const cannot be redeclared and updated, it will always be constant but can be uploaded when used as object.it is a block scope variable

const Pi = 3.14;
console.log(Pi);

let a;
a = 45;
console.log(a); //will print but this not with const


{
    let b=5;
    console.log(b);
}
{
    let b=454;
    console.log(b);
}
