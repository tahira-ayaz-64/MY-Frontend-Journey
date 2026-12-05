function Student(name, age, semester) {
    this.name = name;
    this.age = age;
    this.semester = semester;
}

           // new Keyword & Creating Instances

function Student(name, age, semester) {
    this.name = name;
    this.age = age;
    this.semester = semester;
}

                    // Creating objects

let student1 = new Student("Tahira", 20, 5);
let student2 = new Student("Sara", 21, 6);
let student3 = new Student("Khola", 19, 3);

console.log(student1);
console.log(student2);
console.log(student3);

console.log(student1.name);
console.log(student2.name);
console.log(student3.name);

                  // Constructor Function with Methods

function Student(name, age) {
    this.name = name;
    this.age = age;

    this.introduce = function() {
        console.log("My name is " + this.name);
    };
}

let student4= new Student("Tahira", 20);
let student5 = new Student("Sara", 21);

student4.introduce();
student5.introduce();