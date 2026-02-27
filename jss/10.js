// Strings 

//  let str = "Nitin";
//  console.log(str);
//  console.log(str.length);
//  console.log(str[4]);//n since strt from 0

 // Template Literals- special type of string 
 let tem = `This is a template literals ${1+5+9}`;
 console.log(tem);

 let obj = {
    item : "pen",
    price : 5,
 };

//  console.log("The cost of", obj.item, "is", obj.price, "rupees."); or

let output = `The cost of ${obj.item} is ${obj.price} ruppees` //${expr} called string interpolation
console.log(output);

// Escape characters -
// \n - next line 
// \t - tab space
// both count as 1 character length 1 

// Strings methods in JS 

//1.uppercase and lowercase
let str = "nitinpatel";
str = str.toUpperCase(); //similarily toLowerCase()
console.log(str);

// Js strings are immutable , no change in orginal string , always change in new string 

//2.trim
let str1 = "    nitin  patel   ";
console.log(str1.trim()); //str.trim remove strt and end space and not the middle space


//slice -
let str2 = "01234567";
console.log(str2.slice(1,5)); // slice show words(strt,end)

//concat
let str3 = "nitin";
let str4 = "patel";
console.log(str3.concat(str4));//or console.log(str3+str4);

//
let str5 = "hellololo";
console.log(str5.replaceAll("lo","p"));

//str.char

let str6 = "Ilovejs"

console.log(str6.charAt(5)); //j

let str7 = "ILoveS"
str7[5]="N";
console.log(str7); // ILoveS will print 

let str8 = "ILoveS"
str8=str8.replace("S","N");
console.log(str8); // ILoveS will print 

//practice ques
let fullName = prompt("Enter Your fullname without spaces");
let username = "@" + fullName + fullName.length;
console.log(username);
