// "any" is the most flexible type
// It tells the compiler to skip type-checking for a specific variable
// It should be used rarely because it bypasses TypeScript's type safety features. Use "any" when:
// When migrating JavaScript code to TypeScript
// When working with dynamic content where the type is unknown
// When you need to opt out of type checking for a specific case

let u = true;
// u = "string";        // Error: "string" is not assignable to boolean
// Math.round(u);       // Error: boolean is not assignable to parameter number

// Setting a variable to "any" disables type-checking
let v:any = true;
v = "string";       // no error
Math.round(v);      // no error

// "any" should be avoided at "any" cost.