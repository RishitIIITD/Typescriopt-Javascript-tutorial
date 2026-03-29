// Variables declared with let have Block Scope
// Variables declared with let must be Declared before use
// Variables declared with let cannot be Redeclared in the same scope, but they can be reassigned

// Block Scope
// let and const provide block scope.
// Variables declared inside a { } block cannot be accessed from outside the block:
{
    let x = 5;
}
// console.log(x);      // Will throw an error

// Global scope
// var provides global scope. variables declared with "var" cannot have block scope.
// Variables declared with var inside a { } block can be accessed from outside the block:
{
    var y = 5;
}
console.log(y);      // Will not throw an error

// Variables defined with "let" cannot be re-declared in the same block.
let x = "John Doe";
console.log(x);
// let x = 0;       // Will throw an error
// console.log(x);

// Variables defined with "let" can be re-assigned in the same block.
x = "John Snow";
console.log(x);

// Variables defined with "let" need to be declared before use.
// carName = "Volvo";
// let carName;        // Will throw an error
// console.log("Car Name has value:", carName);