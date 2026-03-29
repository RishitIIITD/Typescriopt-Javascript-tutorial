/*
Variables defined with const have Block Scope
Variables defined with const cannot be Redeclared
Variables defined with const cannot be Reassigned
*/

// Variables defined with const cannot be redeclared
const e = 2.71;
console.log(e);
// const e = 3.14;      // this will throw an error
// console.log(e);

// Variables defined with const cannot be reassigned
const PI = 3.14;
console.log(PI);
// PI = 10;     // This will give an error
// console.log(PI);

// const variables must be assigned a value when declared
// const pi;        // This will throw an error
// pi = 3.14;

// Always use const when you know that the value will not change. Use const when you declare:
// A new array
// A new object
// A new function
// A new RegExp

// const doesn't define a constant value, it defines a constant reference to a value. Hence, you can:
// 1. Change the elements of a constant array
const cars = ["Saab", "Volvo", "BMW"];
console.log(cars);

// You can change an element:
cars[0] = "Toyota";
console.log(cars);

// You can add an element:
cars.push("Audi");
console.log(cars);

// But, you can't reassign the array:
// cars = ["Toyota", "Volvo", "BMW"];    // This will throw an error

console.log();

// 2. Change the properties of a constant object
const car = {type:"Fiat", model:"500", color:"white"};
console.log(car);

// You can change a property:
car.color = "red";
console.log(car);

// You can add a property:
car.owner = "Johnson";
console.log(car);

// But, you can't reassign the object:
// car = {type:"Volvo", model:"EX60", color:"red"};     // This will throw an ERROR

// Using const before it is declared will throw an error
// alert (carName);
// const carName = "Volvo";    // This will throw an error because carName is used before it is declared