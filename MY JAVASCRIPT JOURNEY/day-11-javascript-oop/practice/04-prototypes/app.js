                   // Constructor Function

function Car(brand, model) {
    this.brand = brand;
    this.model = model;
}

                 // Adding Method to Prototype

Car.prototype.showBrand = function() {
    console.log("Car Brand: " + this.brand);
    console.log("Car Model: " + this.model);
};

                     // Creating Instances

let car1 = new Car("Toyota", "Corolla");
let car2 = new Car("Honda", "Civic");

                     // Calling Methods

car1.showBrand();
car2.showBrand();

               // Prototype Chain
    
function Student(name) {
    this.name = name;
}

Student.prototype.sayHello = function() {
    console.log("Hello " + this.name);
};

let student1 = new Student("Tahira");

                      // Own property

console.log(student1.name);

                     // Prototype method

student1.sayHello();

                  // Built-in prototype method

console.log(student1.toString());

                // Prototype Inheritance

                     // Parent Constructor
function Person(name) {
    this.name = name;
}

Person.prototype.introduce = function() {
    console.log("My name is " + this.name);
};

                       // Child Constructor
function Student(name, semester) {
    Person.call(this, name);
    this.semester = semester;
}

               // Inherit Parent Prototype
Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;

                      // Creating Students

let student6 = new Student("Tahira", 5);
let student7 = new Student("Sara", 6);
let student8 = new Student("Ayesha", 3);
let student9 = new Student("Hina", 4);
let student10 = new Student("Zara", 2);
 
                      // Calling Methods
student6.introduce();
console.log(student6.semester);

student7.introduce();
console.log(student7.semester);

student8.introduce();
console.log(student8.semester);

student9.introduce();
console.log(student9.semester);

student10.introduce();
console.log(student10.semester);