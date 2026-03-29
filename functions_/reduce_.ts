// Array.reduce() is used to reduce an array to a single value by applying a callback function to each element of the array.
// array.reduce(callback, initialValue)
// callback(accumulator, current_elt)
// If initialValue is not provided, 1st elt. is used, and the iteration starts from the 2nd elt.

const arr: number[] = [1, 3, 5 ,7];
let sum = arr.reduce((p, c) => p+c, 0);     // Take an initial value of 0, add it to the accumulator 'p'
// Take the current elt. 'c' and keep adding it to the accumulator 'p'
// p = 0, c = 1
// p = 1, c = 3
// p = 4, c = 5
// p = 9, c = 7
// p = 16
console.log(sum);       // 16