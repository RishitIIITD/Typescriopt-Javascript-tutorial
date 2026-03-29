// Good practice: Name constructor functions with an upper-case first letter.
function Person(first, last, age, eye){
    this.firstName = first;
    this.lastName = last;
    this.age = age;
    this.eyeColor = eye;
}

// Use new Person() to create many new Person objects
const Father = new Person("Pope", "Francis", 99, "brown");
const Mother = new Person("Teresa", "May", 95, "green");
const sister = new Person("Anna", "Frank", 29, "black");

console.log(JSON.stringify(Father));

console.log();

// Add a Property to an Object
Father.nationality = "British";     // The new property will be added to Father, not any other Person objects

console.log(JSON.stringify(Father));

// Add a Property to a Constructor: To add a new property, you must add it to the constructor function prototype:
Person.prototype.nationality = "English";

console.log();

// A constructor function can also have methods:
function Person2(first, last, age, eye) {
    this.firstName = first;
    this.lastName = last;
    this.age = age;
    this.eyeColor = eye;
    this.fullName = function() {
        return "My name is " + this.firstName + ' ' +this.lastName;
    }
}

const Brother = new Person2("John", "Doe", 30, "blue");

console.log(Brother.fullName());    // Call the fullName method

// Add a Method to an Object
Brother.changeName = function(newName){     // The new method will be added to Brother, not any other Person2 objects
    this.firstName = newName
}

Brother.changeName("Snow");

console.log(Brother.fullName());    // Call the fullName method again to see the change

// Add a Method to a Constructor: To add a new method, you must add it to the constructor function prototype:
Person2.prototype.changeName = function(newName){
    this.firstName = newName;
}

// Built-in JS constructors:
// new Object()   // A new Object object
// new Array()    // A new Array object
// new Map()      // A new Map object
// new Set()      // A new Set object
// new Date()     // A new Date object
// new RegExp()   // A new RegExp object
// new Function() // A new Function object

// Use object literals {} instead of new Object().
// Use array literals [] instead of new Array().
// Use pattern literals /()/ instead of new RegExp().
// Use function expressions () {} instead of new Function().