// Primitive copy vs object reference behavior in memory.
// Run: node 01-datatypes/memory.js

const firstVariable = 42;
const secondVariableCopy = firstVariable;
const secondVariableChanged = 100;
console.log(firstVariable); // 42
console.log(secondVariableCopy); // 42
console.log(secondVariableChanged); // 100

//summary: in primitive data types, when we assign a variable to another variable, it creates a copy of the value. So, changing one variable does not affect the other variable.

console.log(" ");

// ------------------------------------------------------------------

const person1 = {
    name: "Alice",
    age: 30
};

const person2 = person1; // person2 references the same object as person1

person2.age = 35; // changing the age property of person2 also changes it for person1

console.log(person1); // { name: "Alice", age: 35 }
console.log(person2); // { name: "Alice", age: 35 }

//summary: in non-primitive data types (objects), when we assign a variable to another variable, it creates a reference to the same object. So, changing one variable will affect the other variable since they both reference the same object.
