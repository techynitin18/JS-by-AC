// DOM Manipulation Properties

// tag name - returns tag for element nodes

let heading = document.getElementById("heading");
console.dir(heading);

// parent -> child -> descendants. siblings div script for body
// DOM tree - 1.text nodes 2.comment 3.elements

//innerText - returns the text content of the element and all its children
//innerHTML - returns the plain text or HTMl contents in the element 
let div = document.querySelector("div");
console.dir(div); // /n means next line

//textContent - returns textual content even for hidden elements
let head= document.querySelector("h3");
console.dir(head);

// practice 

let h2 = document.querySelector("h2");
console.dir(h2.innerText);
h2.innerText = h2.innerText + " from Nitin Patel";

let divs = document.querySelectorAll(".box");

let idx = 1;
for (div of divs){
    div.innerText = `new unique value ${idx}`;
    idx++;
}
//or

// divs[0].innerText = "new unique value 1";
// divs[1].innerText = "new unique value 2";
// divs[2].innerText = "new unique value 3";