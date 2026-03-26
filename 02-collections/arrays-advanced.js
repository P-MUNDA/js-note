// Advanced array operations: concat, spread, flat, from, and of.
// Run: node 02-collections/arrays-advanced.js

const firstArray = [1, 2, 3, 4, 5];
const secondArray = ["a", "b", "c", "d", "e"];


firstArray.push(secondArray);
console.log(firstArray); // [1, 2, 3, 4, 5, ["a", "b", "c", "d", "e"]]

firstArray.pop();
console.log(firstArray); // [1, 2, 3, 4, 5]

//concatenating two arrays

const combinedArray = firstArray.concat(secondArray);

console.log( combinedArray); // [1, 2, 3, 4, 5, "a", "b", "c", "d", "e"]

const spreadCombinedArray = [...firstArray, ...secondArray];
console.log(spreadCombinedArray); // [1, 2, 3, 4, 5, "a", "b", "c", "d", "e"]

const nestedArray = [2, 3, [4, 5, [6, 7]]];
const flattenedArray = nestedArray.flat(Infinity);
console.log(flattenedArray); // [2, 3, 4, 5, 6, 7]

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

////////////////Usefull for dataScraped data from website and want to convert it to array of objects/////////////////////////

////////////////first check the data is in array or not

console.log(Array.isArray(firstArray)); // true

// convert string to array

console.log(Array.from("Parasuram")); // ["P", "a", "r", "a", "s", "u", "r", "a", "m"]


/////INTERESTING CASE

console.log(Array.from ({name: "Parasuram"}))  //  []  // because the object does not have a length property, so it is treated as an empty array.
//  If the object had a length property, it would create an array with that many undefined elements.

// we need to specify what to convert in the object , the keys or the values

    console.log(Array.from ({name: "Parasuram"}, (value, index) => value)); // ["Parasuram"]  // because we are converting the values of the object to an array, so it creates an array with the value "Parasuram".
     
    console.log(Array.from ({name: "Parasuram"}, (value, index) => index)); // [0]  // because we are converting the keys of the object to an array, so it creates an array with the index 0.

//// convert multiple values to array

let score1 = 90;
let score2 = 80;
let score3 = 70;

console.log(Array.of(score1, score2, score3)); // [90, 80, 70]  // because we are converting the values to an array, so it creates an array with the values 90, 80 and 70.