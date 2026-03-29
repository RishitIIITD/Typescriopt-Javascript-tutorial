// TypeScript catches type-related errors during development

// Explicit Type Mismatch
let username: string = "johan";
// username = 2;       // Error: number is not assignable to "string"

// Implicit Type Mismatch
let score = 100;
// score = "hundred";      // Error: "string" is not assignable to number

// TS vs JS
// In JS, this would run without any errors, resulting in bugs:
// function add(a, b){
//     return a+b;
// }

// In TS, these issues are caught at compile time:
function add(a: number, b:number): number {
    return a+b;
}

// console.log(add('5', 3))        // Error: string is not assignable to number