// Sample object
const person = {
    name: "John",
    age: 30,
    city: "New York"
};

// 1. Display properties in a loop
let text = "";
for (let x in person){
    text += person[x] + ' ';        // only use person[x] in loop. person.x will not work bcuz 'x' is the loop variable
};

console.log("Object properties:");
console.log(text);

console.log();

// 2. Object.values(): Creates an array from the object property values.
const myArray = Object.values(person);
console.log(myArray);

console.log();

// 3. Object.entries(): Makes it simple to use objects in loops.
const fruits = {Bananas:300, Oranges:200, Apples:500};

text = "";
for (let [fruit, value] of Object.entries(fruits)){     // Object.entries() give array of key:value pairs of properties
    text += fruit + ": " + value + "\n";
}

console.log(text);

// 4. JSON.stringify(): Converts objects to a string. The result will be in JSON notation
let myString = JSON.stringify(person);

console.log(myString);