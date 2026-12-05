console.log("JavaScript OOP Started!");

               // ObjectS 

let car = {
    brand: "Toyota",
    model: "Corolla",
    year: 2024,
    color: "Black"
};

console.log(car);
console.log(car.brand);
console.log(car.model);

               // Access, Add & Update Object Properties


                            // Access

console.log(car.brand);

                               // Add

car.price = 5000000;

                            // Update
car.color = "White";

                            // Final Object
console.log(car);

               // Object Methods(when function is defined inside Object)

let student = {
    name: "Tahira",
    age: 20,

    introduce: function() {
        console.log("My name is " + this.name);
    }
};

student.introduce();

                     // Nested Objects.

let student1 = {
    name: "Tahira",
    age: 20,

    address: {
        city: "Muzaffarabad",
        country: "Pakistan"
    }
};

console.log(student1.name);
console.log(student1.address.city);
console.log(student1.address.country);

                   // Destructuring method

        
let book = {
    title: "JavaScript Basics",
    author: "John",
    price: 1500
};
 
                     // Destructuring
let { title, author, price } = book;

console.log(title);
console.log(author);
console.log(price);
