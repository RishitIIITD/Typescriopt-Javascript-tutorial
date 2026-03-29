// The most basic types in TypeScript are called "primitives"

// 1. Boolean
let isActive: boolean = true;       // variable_name: type

// 2. Number: both integers and floating-point numbers
let decimal: number = 6;
let hex: number = 0xf00d;
let binary: number = 0b1001
let octal: number = 0o744;
let float: number = 3.14;

// 3. Strings: Can use single quotes ('), double quotes (""), backticks (`) for template literals
let name: string = "John Doe";
let color: string = 'red';
let sentence: string = `Hello, My name is ${name} and I like the color ${color}`;       // Use ${var} to use the variable
console.log(sentence);

// 4. BigInt: Whole numbers larger than 2^53-1
const large_num: BigInt = 9007199254740991n;        // Use 'n' suffix to create a BigInt

// 5. Symbol: Creates unique identifiers. Useful for creating property keys and constants.
const unique_key: symbol = Symbol("Reviews");
const product = {
    [unique_key]: "This product is absolutely great!!"
}
console.log(product[unique_key]);