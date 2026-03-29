// Array functions allow us to write shorter function syntax.
// function_name = (parameters) => {return_value}
let myFunc = (x, y) => {x * y};
console.log(myFunc(2, 5));

hello = () => {
    return "Hello, Everynyan!!";
}
console.log(hello());

// If the function has only 1 statement and returns a value, you can remove the brackets {} and the "return" keyword:
hello2 = (name) => "Hello, " + name;
console.log(hello2("Ryan!!"));

// If you have only 1 parameter, you can remove the brackets() around the parameter:
hello3 = name => "Hello, " + name;
console.log(hello3("there!!"));