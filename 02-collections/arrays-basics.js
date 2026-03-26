// Array basics: creation, indexing, and core mutating methods.
// Run: node 02-collections/arrays-basics.js

const myArray = [1, 2, 3, 4, 5];

const myHeroes = ["Superman", "Batman", "Wonder Woman"];
console.log(myHeroes[0]);
console.log(myArray[0]); // 1
console.log(myArray[2]);

const fruits = new Array("Apple", "Banana", "Cherry");
console.log(fruits[1]); // Banana

// Array Methods
console.log(myArray.length); // 5
myArray.push(6); // adds 6 to the end of the array
console.log(myArray); // [1, 2, 3, 4, 5, 6]

myArray.pop(); // removes the last element (6)
console.log(myArray); // [1, 2, 3, 4, 5]


/// worst case of unshift and shift is O(n) because it needs to reindex all the elements in the array after adding or removing an element at the beginning.
myArray.unshift(0);

console.log(myArray); // [0, 1, 2, 3, 4, 5]

myArray.shift(); // removes the first element (0)
console.log(myArray); // [1, 2, 3, 4, 5]

 console.log(myArray.indexOf(3)); // 2
 console.log(myArray.includes(4)); // true
 console.log(myArray.includes(10)); // false


 const newArray = myArray.join();
    console.log(newArray); // "1,2,3,4,5"
