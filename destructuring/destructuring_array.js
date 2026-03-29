// Array Destructuring: We can unpack array elements
const fruits = ["Bananas", "Oranges", "Apples", "Mangos"];

let [fruit1, fruit2] = fruits;

console.log(fruit1);
console.log(fruit2);

console.log();


// Skip array values using 2 or more commas (,)
let [fruit3,,fruit4] = fruits;      // ", elt," means a single elt.

console.log(fruit3);
console.log(fruit4);

console.log();

// We can pick up values from specific index locations of the array:
let {[3]:fruit5, [0]:fruit6} = fruits;

console.log(fruit5);
console.log(fruit6);

console.log();

// You can end a destructuring syntax with a "...rest". This will store all remanining values into an array
const num = [10, 20, 30, 40, 50];

let [num1, num2, ...rest] = num;

console.log(num1);
console.log(num2);
console.log(rest);