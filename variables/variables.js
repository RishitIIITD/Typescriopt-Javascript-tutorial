// JS variables can be declared in 4 ways:

// 1. Automatically
x = 5;
y = 6;
z = x + y;

// NOTE: Good practice is to declare variables before using them, or declare all variables at the top of the script.

// 2. Using var: Only use for old browsers
var x = 5;
var y = 6;
var z = x + y;

// 3. Using let: Its value can be changed
let a = 5;
let b = 6;
let c = a + b;
console.log("Using let:");
console.log(c);
c = 10;
console.log(c);

console.log();

// 4. Using const: Its value cannot be changed
const p = 5;
const q = 6;
const r = p + q;        // 11
console.log("Using const:");
console.log(r);

// r = 10;    This will throw an error
// console.log(r);

console.log();

// When to use var, let, and const?
// 1. Always declare variables
// 2. Always use const if the value should not be changed
// 3. Always use const if the type should not be changed (Arrays and Objects)
// 4. Only use let if you can't use const
// 5. Only use var if you MUST support old browsers.

// A variable declared without a value will have the value undefined.
let carName;
console.log("Car Name has value:",carName);

console.log();

// Re-declaring a variable
// If you re-declare a variable with var, it will not lose its value.
var busName = "Volvo";
console.log("Bus Name has value:",busName);
var busName;
console.log("Bus Name has value:",busName);

console.log();

// You can't re-declare a variable with let or const

let bikeName = "Honda";
console.log("Bike Name has value:",bikeName);
// let bikeName;        // This will throw an error
// console.log("Bike Name has value:",bikeName);

const truckName = "Ford";
console.log("Truck Name has value:",truckName);
// const truckName;        // This will throw an error
// console.log("Truck Name has value:",truckName);

console.log();

// If you put a number in quotes, the rest of the numbers will be treated as strings, and concatenated.
let x1 = '5' + 2 + 3;
console.log(x1);        // 523

let y1 = 2 + 3 + '5';
console.log(y1);        // 55