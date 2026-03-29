// Type Inference: TypeScript automatically determines the type based on the assigned value. Use it for:
// Simple variable declarations with immidiate assignment
// When the type is obvious from the context

// TypeScript infers "string"
let username = "alice";
// infers number
let score = 93;
// infers boolean array
let flags = [false, true, false];
// infers return type as number
function add(a: number, b:number){
    return a+b;     // automatically deduces that the return type will be number only
}

// Type inference works best when the variables are initialized at declaration
// Uninitialized variables have type "any" by default. Unless, you enable "strictNullChecks" in tsconfig.json

// Object Literal Inference
const user = {
    name: "Alice",
    age: 30,
    isAdmin: true
};

console.log(user.age);
// console.log(user.email);     // Error: "email" doesn't exist in user