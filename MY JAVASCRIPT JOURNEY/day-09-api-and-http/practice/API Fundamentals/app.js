console.log("API Learning Started!");

console.log("Client sends a request.");

console.log("Server sends a response.");

                // Client, Server, Request and Response

let Button = document.getElementById("request-btn");
let result = document.getElementById("result");
Button.addEventListener("click", function(){
    console.log("Client : sending request...");
    result.innerHTML="Server : request recieved";
    console.log("Server : sending response...");
});

            // JavaScript Object Notation(JSON)

let Student = {
    "name": "Tahira Ayaz",
    "age":" 19",
    "course":"Software Engineering",
    "isstudent":true
};
console.log(Student);
console.log(Student.name);
console.log(Student.age);

            // JSON.stringify() and JSON.parse()
            // // Convert Object into JSON String

let student = {
    name: "Tahira",
    age: 18
};

let jsonData = JSON.stringify(student);

console.log(jsonData);
console.log(typeof jsonData);

            // Convert JSON String into Object

let convertedData = JSON.parse(jsonData);

console.log(convertedData);
console.log(convertedData.name);

          