// A JS function is executed when "something" invokes it (calls it).
function myFunc(p1, p2){
    let localvar = 3.14;// local variables are created when a function starts, and deleted when the function is completed
    return p1*p2;
}

let x = myFunc(2, 3);
console.log(x);

// Accessing a function without () returns the function, not the function result
let value = myFunc;
console.log(value);