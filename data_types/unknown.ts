// First, learn any

// "unknown" is a type-safe counterpart of "any"
// It means: This could be anything, so you must perform some type of checking before you use it.

// unknown vs any
// "unknown" must be type-checked before use
// you can't access properties on an "unknown" without type assertion
// you can't call or construct values of type "unknown"

// TS will prevent "unknown" types from being used without proper type checking
let w:unknown = 1;
w = "string";       // no error
w = {
    randomMethod: () => {
        console.log("I think therefore I am");
    }
} as {randomMethod: () => void}

// w.randomMethod();        // Error: object is of type "unknown"
if (typeof w === "object" && w!=null){
    (w as {randomMethod: Function}).randomMethod();
}

// when to use "unknown":
// When migrating from JS to TS
// When handling data from external sources (like APIs, user input, etc.)
// When you want to ensure type safety but allow flexibility

// type narrowing: You can narrow down the type of an "unknown" value using type guards.
function processValue(value: unknown){
    if (typeof value === "string"){
        // value will now be treated as a "string"
        console.log(value.toLowerCase);
    }
    else if (Array.isArray(value)){
        // value will now be treated as an array
        console.log(value.length);
    }
}