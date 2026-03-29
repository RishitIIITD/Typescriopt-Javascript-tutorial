// Return Type: Can be explicitly defined
function getTime(): number {        // ": number" means that this function returns a number
    return new Date().getTime();
}
// If no return type is defined, TypeScript will attempt to infer it through the types of the variables or expression returned.

// Void return type: Used to indicate a function doesn't return any value
function printHello(): void {
    console.log("Hello world!");
}

// Parameter type:
function multiply(a: number, b:number) {
    return a*b;
}
// If no parameter type is defined, TS will default to using "any"

// Optional parameters:
function add(a: number, b:number, c?: number){      // "var_name?" denotes optional parameter
    return a+b+(c||0);      // if 'c' is given, add it. Else, add 0
}

// Default parameters:
function pow(base: number, exponent: number = 10,
    PI = 3.14): number{     // TS can also infer the type from the default value
    return base**exponent*PI;
}

// Named parameters:
// In normal functions,
function divide(dividend: number, divisor: number): number{
    return dividend/divisor;
}
// you must remember the order
console.log(divide(10, 2));       // 10/2 -> correct. This is what we want
console.log(divide(2, 10));      // 2/10 -> incorrect. This is not what we want

// In functions with named parameters
function divide2({dividend, divisor}: {dividend: number, divisor: number}){
    return dividend/divisor;
}
// Now, the function expects 1 object, not 2 arguments.
// dividend and divisor are pulled out of that object
// {dividend, divisor} means
// const dividend = obj.dividend;
// const divisor = obj.divisor;
// : {dividend: number, divisor: number} means: The argument must be an object with exactly these properties and types
console.log(divide2({dividend: 10, divisor: 2}));        // correct way to call the function. Here, no order confusion
console.log(divide2({divisor: 2, dividend: 10}));        // also
// divide2(10, 2)       // wrong way

// IMPORTANT: if you pass more variables to the object than the function requires, it will just check the ones it needs
// and ignore the rest.
const args = {dividend: 10, divisor: 2, precision: 2};      // precision isn't defined in the function, but still passed
// So, TS will ignore that and work with only dividend and divisor (given that they are correct)
console.log(divide2(args));
// Functions DO NOT say "only" these properties. They say "atleast" these properties.

// Rest parameters:
// Normal functions have a fixed no. of arguments
function add2(a: number, b: number){
    return a*b;
}
// But what if you want:
// add2(1, 2)
// add2(1, 2, 3)
// add2(1, 2, 3, 4, 5)

function add3(a: number, b: number,     // 'a' is 1st arg, 'b' is 2nd arg
    ...rest: number[]){     // collect all remaining args into an array called "rest" and every elt. must be a number
    return a+b+rest.reduce((p, c)=>p+c, 0);     // reduce adds all remanining numbers, 0 is the initial value
}
// add3(1, 2) -> rest = []
// add3(1, 2, 3, 4) -> rest = [3, 4]
// add3(1)      // not allowed as missing 'b'
// add3(1, 2, '3')      // not allowed as every elt. of rest must be a number

// RULES:
// 1. Rest parameter must be last
// function f(...rest: number[], x:number) {}       // not allowed
// 2. Only 1 rest parameter allowed
// 3. Rest parameter is always an array type

// Type Alias: 