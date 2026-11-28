
// DOM MANIPULATION PRACTICE

// 1. Creating Elements using createElement()

let newparagraph = document.createElement("p");

console.log(newparagraph);

newparagraph.textContent = "I am learning DOM Manipulation";

console.log(newparagraph);


// 2. Parent and Child Elements

// Select Child
let child1 = document.querySelector(".parent p");

console.log(child1.parentElement);

// Select Parent
let parent = document.querySelector(".parent");

// Select All Children
console.log(parent.children);

// Select First Child
console.log(parent.firstElementChild);

// Select Last Child
console.log(parent.lastElementChild);


// 3. Siblings Traversing

// Next Sibling
let html = document.getElementById("html");

console.log(html.nextElementSibling);

// Previous Sibling
let javascript = document.getElementById("javascript");

console.log(javascript.previousElementSibling);


// 4. Adding Elements using appendChild()

let container = document.getElementById("container");

container.appendChild(newparagraph);


// 5. Adding Elements using append()

let parent1 = document.querySelector(".parent");

let newElement = document.createElement("p");

newElement.textContent = "Python";

parent1.append(newElement);


// 6. Adding Elements using prepend()

let newElement2 = document.createElement("p");

newElement2.textContent = "React";

parent1.prepend(newElement2);


// 7. Removing Elements from DOM using remove()

let paragraph = document.getElementById("remove-me");

console.log(paragraph);

paragraph.remove();

console.log(paragraph);

console.log("Paragraph removed successfully!");


// 8. Removing Child Elements using removeChild()

let container1 = document.getElementById("container1");

let child = document.getElementById("child");

console.log(container1);

console.log(child);

console.log(child.parentElement);

container1.removeChild(child);

console.log("Child Element removed!");


// 9. Final Console Messages

console.log("DOM Practice Started!");

console.log("HTML Next Sibling:", html.nextElementSibling);

console.log("JavaScript Previous Sibling:", javascript.previousElementSibling);

console.log("All DOM Practice Completed!");
