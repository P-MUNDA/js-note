// Date creation and formatting examples.
// Run: node 01-datatypes/dates.js

let myDate = new Date(2026, 7, 7);
console.log(myDate);
console.log(typeof myDate);
/////
console.log(myDate.toDateString()); // sun Mar 22 2026
console.log(myDate.toTimeString()); //20:59:34 GMT+0530 (India Standard Time)
console.log(myDate.toLocaleDateString()); //3/22/2026
console.log(myDate.toLocaleTimeString()); // 8:59:34 PM

let myDate1 = new Date("12-29-1999");
console.log(myDate1.toLocaleDateString()); // 12/29/1999
console.log(myDate1.toLocaleTimeString()); // 12:00:00 AM
console.log(myDate1.toDateString()); // Wed Dec 29 1999

let anotherDate = new Date().getTime();
console.log(anotherDate); // 1700000000000 (milliseconds since Jan 1, 1970)
