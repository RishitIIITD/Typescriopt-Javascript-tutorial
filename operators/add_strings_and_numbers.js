// Adding a number and a string will return a string.
let y = '5' + 5;
console.log(y);

let z = "Hello" + 5;
console.log(z);

// typeof: Returns the type of a variable
console.log("The type of y:",typeof y);

// instanceof: Returns true if an object is an instance of an object type. Works only with objects, not primitives.
let x = new Number(5);
console.log("Is x an instance of Number?", x instanceof Number);

// Primitives like 5 are not objects, so instanceof will always return false for them.
// Use typeof x === "number" to check for a number primitive.
let a = 5;
console.log("Is a an instance of Number?", a instanceof Number);
console.log("Is a an instance of Number?", typeof a === "number");