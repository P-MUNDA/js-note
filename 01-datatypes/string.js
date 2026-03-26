// String basics and common string methods.
// Run: node 01-datatypes/string.js

const myname = "Parasuram";
const yourname = "Shivani";
console.log(myname);
console.log(yourname);

//old way of concatenating strings
const greeting = "Hello, " + myname + " and " + yourname + "!";
console.log(greeting);

//new way of concatenating strings using template literals
const greetingTemplate = `Hello, ${myname} and ${yourname}!`;
console.log(greetingTemplate);

//another way of string declaration using String constructor
const string1 = new String('Hello World');
console.log(string1);

console.log(yourname.length); // 7
console.log(yourname.toUpperCase());
console.log(yourname.charAt(0)); // S
console.log(yourname.indexOf('v')); // 3
console.log(yourname.slice(0, 5)); // Shiv
console.log(yourname.split('')); // [ 'S', 'h', 'i', 'v', 'a', 'n', 'i' ]
console.log(myname.replace ("a", "A")); // PArasuram
console.log(myname.includes("sura")); // true
console.log(myname.startsWith("Para")); // true
console.log(myname.endsWith("ram")); // true    

