// Object creation, merging, and array-of-objects access.
// Run: node 02-collections/objects-merging.js

const tinderUser = new Object();

const tinderUser2 = {};

///Interview q: how to declare, use and access symbol in objects.

//object literal
let mySymbol = Symbol("myfirstSymbol");
//difference between symbol and new symbol is that symbol is a primitive data type and new symbol is an object.
console.log(mySymbol);
console.log(tinderUser);
//object literal
console.log(tinderUser2);

tinderUser.id = "12345tt";
tinderUser.name = "Parasuram";
tinderUser.age = 24;
tinderUser.isLoggedIn = false;
// console.log (tinderUser);

const regularUser = {
    email: "parasuram@example.com",
    fullname: {
        userfullname: "Parasuram",
        userlastname: "Kumar"
    }
};

// console.log(regularUser.fullname.userfullname); // Parasuram

// combine objects
const obj1 = {
    key1: "value1",
    key2: "value2"
};
const obj2 = {
    key3: "value3",
    key4: "value4"
};
const obj3 = Object.assign(obj1, obj2);
console.log(obj3);

// modern and most used way to combine objects is using spread operator
const object1 = { 1: "one", 2: "two" };
const object2 = { 3: "three", 4: "four" };
const mergedWithSpread = { ...object1, ...object2 };
console.log(mergedWithSpread);


// use case scenario: data from databases commonly arrives as an array of objects.
const userData =[
    { name: "Parasuram", age: 24, city: "Hyderabad"},
    { name: "John", age: 30, city: "New York"},
    { name: "Jane", age: 28, city: "Los Angeles"},
    { name: "Bob", age: 35, city: "Chicago"}
]


// to print value we can either use  loop through the array of objects or use map method to get the values in an array of objects with key value pairs. here is how to do that using map method.

console.log(userData[0].name); // Parasuram
console.log(userData[1].age); // 30
console.log(userData[2].city); // Los Angeles


// // td get alll the keys of an object

// console.log(Object.keys(tinderUser)); 
//  [ 'id', 'name', 'age', 'isLoggedIn' ] // returns an array of keys of the object

// // to get all the values of an object
console.log(Object.values(tinderUser)); 
// // [ '12345tt', 'Parasuram', 24, false ] 
// // returns an array of values of the object that we can loop through or access by index.
//VVI 

