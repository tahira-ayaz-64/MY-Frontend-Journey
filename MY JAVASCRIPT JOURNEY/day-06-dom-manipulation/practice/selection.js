            
            //getElementById() 

let heading = document.getElementById("main-heading");
console.log(heading);
heading.style.color="#fff";
heading.style.backgroundColor="yellow";
heading.style.fontSize="50px";
heading.style.border="solid red 5px";
heading.style.padding="20px";


         //textContent           

let heading1=document.getElementById("main-heading");
heading1.textContent= "welcome to javascript DOM";

let description = document.getElementById("description");
description.textContent ="I am becoming a JavaScript Developer!";

           // innerHTML

let description1=document.getElementById("description");
description1.innerHTML= "<b>Welcome to JavaScript!</b>"
let heading2=document.getElementById("main-heading");
heading2.innerHTML= "<b>I am practicing DOM Manipulation</b>"

         //getElementsByClassName()

let students = document.getElementsByClassName("student");

console.log(students);
console.log(students[0]);
console.log(students[1]);
console.log(students[2]);

        // getElementsByTagName()

let paragraphs= document.getElementsByTagName("p");
console.log(paragraphs);
console.log(paragraphs[0]);
console.log(paragraphs[1]);

           // querySelector()


let mainheading = document.querySelector(" #main-heading");
let paragraph = document.querySelector(".student");
console.log(mainheading);
console.log(paragraph);

           // querySelectorAll()

let information = document.querySelectorAll(".student");
console.log(information);
console.log(information[0]);
console.log(information[1]);
console.log(information[2]);



