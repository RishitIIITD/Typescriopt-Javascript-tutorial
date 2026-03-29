// JS has 8 datatypes:
// String
// Number
// Bigint
// Boolean
// Undefined
// Null
// Symbol
// Object

// Undefined: A variable without a value, has the "value" undefined. The "type" is also undefined.
let car;
console.log("The value of car:", car);
console.log("The type of car:", typeof car);

console.log();

car = "Toyota";
console.log("The value of car:", car);

console.log();

// Any variable can be emptied, by setting the value to undefined. The type will also be undefined.
car = undefined;
console.log("The value of car:", car);
console.log("The type of car:", typeof car);