// DOM Manipulation - 

// selecting with id:
let heading = document.getElementById("heading");
console.dir(heading);

//selecting with class: shows html collection similar to array
let headings = document.getElementsByClassName("H");
console.dir(headings);
console.log(headings);

// selecting with tag:
let parahs = document.getElementsByTagName("p");
console.dir(parahs);

//Query Selectors - return nodelist 
let firstelements = document.querySelector("p"); // only first para
console.dir(firstelements);

let allelements = document.querySelectorAll("p"); // all para
console.dir(allelements);

let cls = document.querySelectorAll(".H"); //class with dot 
console.dir(cls);

let id = document.querySelector("#heading"); //class with #
console.dir(id);