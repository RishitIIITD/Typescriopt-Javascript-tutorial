const cars = ["Saab", "Volvo", "BMW"];
console.log(cars);
console.log();

// You can also create an array, and then provide the elements:
const cars2 = [];
cars2[0] = "Jaguar";
cars2[1] = "Toyota";
cars2[2] = "Hyundai";
console.log(cars2);
console.log();

// Using the "new" keyword:
const cars3 = new Array("Tata", "Mercedez", "Ferrari");
console.log(cars3);
console.log();

// toString() converts an array to a string of (comma separated) array values
const fruits = ["Banana", "Orange", "Apple", "Mango"];
let f = fruits.toString();
console.log("Type of fruits.toString():",typeof f);
console.log(f);
console.log();

// Arrays are a special type of objects. The "typeof" operator returns "object" for arrays
console.log("Type of array 'fruits':", typeof fruits);
console.log();

// length property returns the length of an array (no. of array elts.)
let len = fruits.length;
console.log("Length of 'fruits' array:", len);
console.log();

// To add a new elt. to an array, use push() method
const fruits2 = ["Banana", "Orange", "Apple"];
fruits2.push("Lemon");
console.log(fruits2);
console.log();

// Warning: Adding elts. with high indices can create undefined "holes" in an array
fruits2[6] = "Guava";
console.log(fruits2);
console.log();

// Common error:
const points = [40];        // Create an array with 1 elt.
// is not the same as 
const points2 = new Array(40);      // Create an array with 40 undefined elts.

console.log(points);
console.log(points2);
console.log();

// How to recognise an array?
console.log("Is fruits2 an array?", Array.isArray(fruits2));        // use Array.isArray() method

console.log("Is fruits2 an array?", fruits2 instanceof Array);      // "instanceof" returns true if object is an array