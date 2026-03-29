const car: {type: string, model: string, year: number} = {
    type: "Toyota",
    model: "Corolla",
    year: 2009
};

// type inference: TS can infer the types of properties based on their values
const bike = {
    type: "Yamaha"
};
bike.type = "Honda";        // no error
// bike.type = 5;      // Error: property of type "string" can't be a number

// Optional Properties: Properties that don't have to be defined in the object definition
const truck: {type: string, mileage?: number} = {       // "optional_var?" is used to denote an optional property
    type: "Chevy"
};
truck.mileage = 2000;

// Index Signatures: Used for objects without a defined list of properties
// An object can have any no. of keys, but all keys and values follow a rule. That rule is an "index signature"
const nameAgeMap: {[index: string]: number} = {};
//  [index: string] -> any property name (key) must be a string
// : number -> every value must be a number
// This object can have any string keys, and the value for every key must be a number
nameAgeMap.Jack = 25;       // "Jack" -> string key, 25 -> number value
// nameAgeMap.Mark = "Fifty";      // "Mark" -> string key, "Fifty" -> string value. value must be number only. Hence, error
nameAgeMap["Alice"] = 30;       // another way to define a key-value pair

// Gotcha rule: Number keys are coerced to strings at runtime
// obj[1] becomes obj['1']