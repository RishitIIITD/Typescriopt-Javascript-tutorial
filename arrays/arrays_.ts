const names: string[] = ["john", "lily", "zoe"];
names.push("peter");        // no error
// names.push(3);       // Error: number can't be pushed into an array of strings

// "readonly" can prevent arrays from being changed
const fruits: readonly string[] = ["Apple"];
// fruits.push("Banana");        // Error: can't push to a "readonly" array

// type inference: If an array has values, TS can infer that.
const numbers = [1, 2, 3];      // inferred to type number[]
numbers.push(4);        // no error
// numbers.push('2');      // Error: can't add string to an array of numbers