// Template literals use back-ticks (``), rather than the quotes ("") to define a string.
let text = `Hello, World!`;
console.log(text);

// Template literals allow both single and double quotes inside a string:
let text2 = `He's often called "Johnny"`;
console.log(text2);

console.log();

// Template literals allow multi-line strings:
let text3 =
`The quick
brown fox
jumped over
the lazy dog.`;
console.log(text3);

console.log();

// String interpolation allows you to insert variables and expressions into a string:
// Syntax: `${expression}`
let firstName = "John";
const PI = 3.14;

let text4 = `Welcome ${firstName}, the value of PI is ${PI}`;

console.log(text4);