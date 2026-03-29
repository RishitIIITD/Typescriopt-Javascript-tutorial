console.log("Start");

// Functions running in parallel with other functions are called asynchronous functions. Eg, setTimeout(), etc.
// Example: Waiting for a timeout
function myFunc(){
    console.log("I love you!!");
}

// setTimeout(callback, delay (in ms)): callback function will be called after the specified delay
// It doesn't block the execution of other code
setTimeout(myFunc, 3000);       // Specify a callback function to be executed on timeout
// When you pass a function as an argument, remember not to use parenthesis ()

console.log("End");