// You can import modules into a file in two ways, based on if they are named exports or default exports.
// 1. For Named Exports: Use curly braces to import specific exports. We can import only by the exact name

import {name, age} from "../exports_/person.js";

console.log(name);
console.log(age);

console.log();

// 2. For Default Exports: Import the default export without curly braces. You can use any name to import
// Original function name: message(), Import name: message2()
import message2 from "../exports_/message.js";

console.log(message2());