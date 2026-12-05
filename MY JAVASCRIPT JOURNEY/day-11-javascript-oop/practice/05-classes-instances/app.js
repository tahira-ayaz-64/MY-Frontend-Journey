class Student {
    constructor(name, age, semester) {
        this.name = name;
        this.age = age;
        this.semester = semester;
    }
}

// Creating Instances
let student1 = new Student("Tahira", 20, 5);
let student2 = new Student("Sara", 21, 6);

console.log(student1);
console.log(student2);

                  // Methods inside Classes

   class Student {
    constructor(name, age, semester) {
        this.name = name;
        this.age = age;
        this.semester = semester;
    }

    introduce() {
        console.log("My name is " + this.name);
        console.log("My age is " + this.age);
    }
}

// Creating Instances
let student3 = new Student("Tahira", 20, 5);
let student4 = new Student("Sara", 21, 6);

// Calling Methods
student3.introduce();
student4.introduce();             