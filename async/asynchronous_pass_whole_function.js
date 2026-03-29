// Continued from asynchronous.js

console.log("Start");

// You can also pass a whole function as an argument to another function:
function myFunc2(name){
    console.log("Hello, " + name + "!");
}

setTimeout(function (){myFunc2("John");}, 2000);    // Passing a whole function as an argument
// myFunc2 is not called immediately, but after 2000 ms

console.log("End");