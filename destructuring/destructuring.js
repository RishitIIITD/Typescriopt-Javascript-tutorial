// Destructuring assignment syntax unpack object properties into variables.
// It can also unpack arrays and other iterables.
const person = {
    firstName: "John",
    lastName: "Doe",
    age: 50
};

// Destructuring. Order of the properties doesn't matter
let {lastName, firstName} = person;

console.log(firstName);
console.log(lastName);
// Destructuring doesn't change the original object.

console.log();

// We can also set default values:
const person2 = {
  firstName2: "John",
  lastName2: "Doe",
  age: 50
};

let {firstName2, lastName2, country = "US"} = person2;

console.log(country);

console.log();

// Object Property Alias
let {lastName2: surname} = person2;

console.log(surname);

console.log();

// String Destructuring: We can unpack string chars
let name = "Giraffe";

let [firstChar, secondChar, thirdChar] = name;
console.log(firstChar);
console.log(secondChar);
console.log(thirdChar);

console.log();

// NOTE: Destructuring can be used with any iterable, including arrays, strings, maps, sets, etc.

// Swap the values of 2 variables:
let a = 5;
let b = 6;

console.log("Before swap, a:", a);
console.log("Before swap, b:", b);

[a, b] = [b, a];

console.log("After swap, a:", a);
console.log("After swap, b:", b);