console.log("Hello World!");
console.log("I am learning JavaScript.");
console.log("This is my first JS lesson.");

            // JavaScript  varibles 

let studentName = "Tahira";
let semester = 5;
let university = "MUST";

console.log(studentName);
console.log(semester);
console.log(university);

let myName = "Tahira";
let myAge = 20;
let mySkill = "JavaScript";

console.log(myName);
console.log(myAge);
console.log(mySkill);

                     // JavaScript Data Type

let name = "Tahira";
let age = 20;
let isStudent = true;

console.log(typeof name);
console.log(typeof age);
console.log(typeof isStudent);

                        // JavaScript Operators

let num1 = 20;
let num2 = 6;

console.log(num1 + num2);
console.log(num1 - num2);
console.log(num1 * num2);
console.log(num1 / num2);
console.log(num1 % num2);
console.log(num1 ** 2);

                       // Comparison Operators

let marks = 75;
let passingMarks = 50;
console.log(marks > passingMarks);
console.log(marks < passingMarks);
console.log(marks === 75);
console.log(marks !== 75);
console.log(marks >= 50);

                        // Logical Operators

                      // AND (&&)

let age1 = 20;
let hasID = true;

console.log(age1 >= 18 && hasID);
                  
                    // OR (||)

let hasCard = false;
let hasCash = true;

console.log(hasCard || hasCash);

                      // NOT (!)

let isRaining = false;

console.log(!isRaining);

let age2 = 22;
let hasLicense = true;
let isStudent1 = false;

console.log(age2 >= 18 && hasLicense);
console.log(age2 >= 18 || isStudent1);
console.log(!hasLicense);
console.log(!isStudent1);

                        // If, Else Conditions

let age3 = 20;

if (age3 >= 18) {
    console.log("You are eligible to vote.");
} else {
    console.log("You are not eligible to vote.");
}


let marks1 = 85;

if (marks1 >= 90) {
    console.log("Grade A+");
} else if (marks1 >= 80) {
    console.log("Grade A");
} else if (marks1 >= 70) {
    console.log("Grade B");
} else {
    console.log("Needs Improvement");
}
               
                    //  For Loop

for (let i = 1; i <= 10; i++) {
    console.log(i);
}

                     // While Loop

let count = 1;

while (count <= 10) {
    console.log(count);
    count++;
}

                    //  JavaScript Functions

   function greet(name) {
    console.log("Hello " + name);
}

greet("Tahira");
greet("Ayaz");                 

                 // Function with Return

function add(a, b) {
    return a + b;
}

let result = add(10, 5);

console.log(result);
                      


function studentInfo(name, semester) {
    console.log("My name is " + name);
    console.log("My semester is " + semester);
}

studentInfo("Tahira", 5);



 function multiply(a,b){
return a*b;
}
let results=multiply(20,5);
console.log(results);

function welcome(name,message){
   console.log(name);
   console.log(message);
}
welcome("Tahira Ayaz","welcome to our JavaScript journey.");