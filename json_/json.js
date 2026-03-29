// JSON (JavaScript Object Notation) is a text format for storing and transporting data.
let person = {"name": "John", "age":30, "car":null};        // Written as {key : value} pairs
// keys: only strings, in double quotes ""
// values: string, number, object, array, boolean, null. If string, use double quotes ""
// It defines an object with 3 properties. Each property has a value

let personName = person.name;
let personAge = person.age;

console.log(personName);
console.log(personAge);

// JSON is a lightweight data-interchange format.
// It is plain text written in JavaScript Object Notation
// You can send a JavaScript object to a server in pure text format.
// You can receive pure text from a server and use it as a JavaScript object.
// File type for JSON: .json