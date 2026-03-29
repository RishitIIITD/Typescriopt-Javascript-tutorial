// map() returns a new array by applying a function to each elt. of the original array
const nums = [1, 2, 3, 4, 5];

console.log("Original array:", nums);

const squares = nums.map(num => num*num);

console.log("Squared array:", squares);