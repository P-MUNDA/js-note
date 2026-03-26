// Primitives and reference types in JavaScript.
// Run: node 01-datatypes/primitives.js

console.log("########################################");
console.log("Primitive data types in JavaScript:");
console.log("########################################");

// 1. strings
const testingVariable = "Hello World ";
console.log(testingVariable);
console.log(typeof testingVariable);
console.log(" ");

// 2. numbers
const num1 = 10;
const num2 = 20;
const sum = num1 + num2;
console.log(sum);
console.log(typeof sum);
console.log(" ");

// 3. booleans
const isJavaScriptFun = true;
console.log(isJavaScriptFun);
console.log(typeof isJavaScriptFun);
console.log(" ");

// 4. undefined
let undefinedVariable;
console.log(undefinedVariable);
console.log(typeof undefinedVariable);
console.log(" ");
// 5. null
const nullVariable = null;
console.log(nullVariable);
console.log(typeof nullVariable);
console.log(" ");

/*
 why null is of type object?

 In JavaScript, the typeof operator returns "object" for null values. 
 This is a quirk of the language and is considered a bug. 
 The reason for this behavior dates back to the early days of JavaScript when the language was first created.
  At that time, the typeof operator was designed to return "object" for all non-primitive types, including null. 
 However, null is actually a primitive value that represents the absence of any object value.
 Despite this inconsistency, it has been retained in JavaScript for backward compatibility reasons.
  Therefore, when you check the type of null using typeof, it will return "object".
*/

// 6. symbols
const symbol1 = Symbol("unique");
const symbol2 = Symbol("unique");
console.log(symbol1);
console.log(symbol2);
console.log(symbol1 === symbol2); // false, symbols are unique
console.log(typeof symbol1); // "symbol"
console.log(" ");


// 7. bigints
const bigInt1 = BigInt(123456789012345678901234567890);
const bigInt2 = 123456789012345678901234567890n;
console.log(bigInt1);
console.log( typeof bigInt1);
console.log(bigInt2);
console.log(" ");
// ------------------------------------------------------------------


//NON-PRIMITIVE DATA TYPES or REFERENCE TYPES IN JAVASCRIPT


// ----------------------------------------------------------------



console.log("########################################");
console.log("Non-primitive data types in JavaScript:");
console.log("########################################");



// objects
const person = {
  name: "Alice",
  age: 30,
  isStudent: false
};
console.log(person);
console.log(typeof person);
console.log(" ");

// arrays
const numbersArray = [1, 2, 3, 4, 5];
console.log(numbersArray);
console.log(typeof numbersArray);   
console.log(" ");

// functions
const add = function(a, b) {
    return a + b;
};
console.log(add(5, 10));
console.log('What is the data type of add?  Ans: ' + typeof add);

function greet(name) {
  console.log(` hello ${name}`);
}
console.log(" ");
greet("Shivani");
console.log( 'The type of greet is: ' + typeof greet);

console.log(" ");


