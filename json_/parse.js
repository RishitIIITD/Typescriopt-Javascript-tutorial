// When receiving data from a web server, data is always a string
// Parse the data with JSON.parse(), and the data becomes a JavaScript object
let string = '{"name":"John", "age":30, "city":"New York"}';        // Make sure the text is in JSON format

const obj = JSON.parse(string);

console.log(obj);