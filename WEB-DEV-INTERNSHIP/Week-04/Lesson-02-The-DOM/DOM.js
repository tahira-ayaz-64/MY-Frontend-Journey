
                // querySelector

document.querySelector("h1").textContent = "Welcome Tahira!";

document.querySelector("p").textContent = "I am learning DOM with JavaScript.";

                 // getElementById()
    
let heading = document.getElementById("heading");
let paragraph = document.getElementById("description");

heading.textContent = "Hello Tahira!";
paragraph.textContent = "I can change HTML using JavaScript.";

              // querySelectorAll
               
let skills = document.getElementById("mySkill");
skills.textContent="I have learnt HTML and CSS and now i am learning JavaScript";


let topics = document.querySelectorAll(".topic");

topics.forEach(function(item) {
    item.style.color = "blue";
});

                // DOM Styling

let title = document.getElementById("title");
let about = document.getElementById("about");

title.style.color = "purple";
title.style.fontSize = "35px";

about.style.color = "green";
about.style.backgroundColor = "lightyellow";

                   // addEventListener()

let button = document.getElementById("my-button");
let myParagraph = document.getElementById("Skill");

button.addEventListener("click", function() {
    myParagraph.textContent = "I can make webpages interactive!";
});

let mybutton = document.getElementById("changeBtn");
let MYPARAGRAPH = document.getElementById("intro");
let Profileheading = document.getElementById("heading");

mybutton.addEventListener("click", function() {

    Profileheading.textContent = "Welcome to My Profile!";
      MYPARAGRAPH .textContent = "I am becoming a JavaScript developer!";

});