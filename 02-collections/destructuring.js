
// Object destructuring and API-shaped data handling examples.
// Run: node 02-collections/destructuring.js

const user = {
    id: "12345tt",
    name: "Parasuram",
    age: 24,
    isLoggedIn: false
};

const { name, age } = user;
console.log(name); // Parasuram
console.log(age); // 24

// Rename variables while destructuring.
const { name: userName, age: userAge } = user;
console.log(`User: ${userName}, Age: ${userAge}`);

// Example API payload.
const apiData = {
    name: "Parasuram",
    age: 24,
    city: "Hyderabad",
    profession: "Software Engineer",
    hobbies: ["Coding", "Traveling", "Cooking"]
};

const { city, hobbies } = apiData;
console.log(city);
console.log(hobbies.join(", "));