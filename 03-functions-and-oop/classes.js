// Class basics: constructor, instance creation, and class methods.
// Run: node 03-functions-and-oop/classes.js

class Student {
    constructor(name, age, classroom) {
        this.name = name;
        this.age = age;
        this.classroom = classroom;
    }

    getDetails() {
        return `Name: ${this.name}, Age: ${this.age}, Classroom: ${this.classroom}`;
    }
}

const ajay = new Student("Ajay Kumar", 24, "VII");
const bijay = new Student("Bijay", 23, "VII");

console.log(ajay.getDetails());
console.log(bijay.getDetails());
console.log(ajay);
console.log(bijay);





