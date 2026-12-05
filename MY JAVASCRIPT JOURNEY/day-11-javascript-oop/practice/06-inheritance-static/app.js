

// 1. INHERITANCE


// Parent Class
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    introduce() {
        console.log("My name is " + this.name);
        console.log("My age is " + this.age);
    }
}

// Child Class
class Student extends Person {
    constructor(name, age, semester) {
        super(name, age);
        this.semester = semester;
    }

    showSemester() {
        console.log("Semester: " + this.semester);
    }

    // Method Overriding
    introduce() {
        console.log("I am a Student: " + this.name);
    }
}

// Creating Instances
let student1 = new Student("Tahira", 20, 5);
let student2 = new Student("Sara", 21, 6);

// Calling Methods
student1.introduce();
student1.showSemester();

student2.introduce();
student2.showSemester();


// 2. MULTILEVEL INHERITANCE


// Grandchild Class
class SoftwareStudent extends Student {
    constructor(name, age, semester, skill) {
        super(name, age, semester);
        this.skill = skill;
    }

    showSkill() {
        console.log("My Skill: " + this.skill);
    }
}

// Creating Object
let student3 = new SoftwareStudent(
    "Ayesha",
    20,
    5,
    "JavaScript"
);

// Calling Methods
student3.introduce();
student3.showSemester();
student3.showSkill();
