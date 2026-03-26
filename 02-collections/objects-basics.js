// Object literals, symbols as keys, and Object.freeze.
// Run: node 02-collections/objects-basics.js


///Interview q: how to declare, use and access symbol in objects. 

//object literal
let mySymbol = Symbol("myFirstSymbol");
console.log(mySymbol);

/////////////////////this is singleton object//////////////is it? 
//
//is it true that objects are made from constructor? yes, all objects in JavaScript are created from constructors.
//  When you create an object using an object literal, it is created using the Object constructor behind the scenes.

const person = {
    name: "Parasuram",
    [mySymbol]: "This is the first time I am using symbol in object", // using symbol as a key in the object
    age: 24,
    city: "Hyderabad",
    profession: "Software Engineer",
    hobbies: ["Coding", "Traveling", "Cooking"],
    greet: function() {
        console.log(`Hello, my name is ${this.name} and I am a ${this.profession}.`);
    }
};
//////////////////////////////////////////////////////

console.log(person.name); // Parasuram
console.log(person["age"]); // 24
person.greet(); // Hello, my name is Parasuram and I am a Software Engineer.

//accessing symbol

console.log(`here is the symbol output: ${person[mySymbol]}`);

person[mySymbol] = "new value of symbol key"; // updating the value of the symbol key in the object
console.log(person[mySymbol]); // This is the updated value of the symbol key in the object
/// to lock an object key value pair we can use Object.freeze() method

Object.freeze(person);
person.name = "New Name"; // this will not change the name property of the person object because it is frozen
console.log(person.name); // Parasuram

console.log(person);
