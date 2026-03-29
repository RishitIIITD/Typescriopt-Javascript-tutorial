// Objects contain many values
const car = {type: "Fiat", model: 500, color: "white"};

// How to define an object:
// 1. Object literal/Object initializers -> List of key:value pairs inside curly braces {}
const person = {firstName:"John", lastName:"Doe", age:50, eyeColor:"blue"};
// You can also create an empty object, and then add the properties:
const person2 = {};
person2.firstName = "John";
person2.lastName = "Doe";
person2.age = 50;
person2.eyeColor = "blue";

// 2. "new" keyword:
// Create an Object
const person3 = new Object();
// Add Properties
person3.firstName = "John";
person3.lastName = "Doe";
person3.age = 50;
person3.eyeColor = "blue";

// Access object properties in 2 ways:
console.log(person3["firstName"]);
console.log(person3.lastName);

console.log();

// Object Methods: These are actions that can be performed on objects.
const person4 = {
    firstName: "John",
    lastName: "Wick",
    id: 5566,
    fullName: function() {
        return this.firstName + ' ' + this.lastName;        // this refers to the object
    }
}

console.log(person4.fullName());

console.log();

// All JS values, except primitives, are objects.
// A primitive values is a value that has no properties or methods. JS defined 7 types of primitive data types:
// string, number, boolean, null, undefined, symbol, bigint

// Objects are Mutable: They are addressed by reference, not by value.
const x = person4;
// 'x' is not a copy of person4. The object 'x' is person4.
// The object 'x' and the object "person4" share the same memory address.
// Any changes to x will also change person:
const person5 = {
  firstName:"John",
  lastName:"Doe",
  age:50,
  eyeColor:"blue"
}

console.log("Age of person5:", person5.age);

const y = person5;
y.age = 10;

console.log("Age of y:", person5.age);