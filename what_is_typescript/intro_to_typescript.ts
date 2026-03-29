// TypeScript is a syntactic superset of JavaScript that adds static typing to the language.
// Syntactic superset means that it shares the same base syntax as JavaScript, but adds something to it.


// Why use TypeScript?
// JS is a loosely typed language. It can be difficult to understand what types of data are being passed.
// TypeScript allows specifying the types of data, and has the ability to report errors when the types don't match.
// Eg, TypeScript will report an error when passing a string into a function that expects a number. JavaScript will not.


// NOTE: TypeScript uses compile time type checking.
// Which means it checks if the specified types match before running the code, not while running the code.


// TypeScript is transpiled into JavaScript using a compiler, which means it runs anywhere that JavaScript runs.
// tsc (TypeScript Compiler) v/s ts-node
// tsc:
// tsc is the official TypeScript compiler that transpiles all TypeScript (.ts) files into plain JavaScript (.js) files,
// typically into an output directory.
// It is primarily used for production builds and for compiling code for environments other than Node.js, such as web browsers.
// The output JavaScript files are then run by the Node.js runtime.
// It reads your tsconfig.json file to apply comprehensive type-checking and configuration rules to the entire project.
// The compilation step happens once, leading to faster startup and execution times for the resulting JavaScript code
// in a production environment. 

// ts-node:
// ts-node is a wrapper for Node.js that compiles TypeScript files on-the-fly, at runtime,
// without generating separate JavaScript files on disk.
// It is ideal for local development, testing, and running command-line scripts
// where the convenience of directly running TypeScript code is valuable.
// When you run a file with ts-node, it dynamically transpiles only the necessary files and their imports just before execution.
// By default, it performs type checking.
// It has a slightly slower startup time compared to running pre-compiled JavaScript because of the on-the-fly compilation step

// developers use ts-node (often with tools like nodemon for file watching) during development and
// use tsc to create a compiled JavaScript bundle for deployment to production.