// Explicit Type Annotations: Explicit declare the type of a variable. Use it for:
// Function paramaters and return types
// Object literals
// When the initial value might not be the final type

// String
let greeting: string = "Hello there";
// Number
let userCount: number = 67;
// Boolean
let isReady: boolean = true;
// Array of numbers
let scores: number[] = [100, 67, 31];

// Function with explicit parameters and return types
function greet(name: string, age: number): string {      // The return type is "string"
    return `Hello ${name}. Happy ${age}th Birthday!!`;      // Parameters "name" has type "string", "age" has type number
}

console.log(greet("Alice", 18));
// console.log(greet("Rohan", "52"));      // Error: String "52" can't be assigned to parameter of type number