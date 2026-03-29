// A callback is a function passed as an argument to another function
// It allows a function to call another function
// A callback function can run after another function has finished
function Display(message){
    console.log(message);
}

function Calculator(a, b, Display){     // Display is a callback function
    let prod = a * b;
    Display(prod);
}

Calculator(5, 10, Display);     // Remember not to use parenthesis ()

// Another example
const nums = [4, 1, -20, -7, 5, 9, -6];

console.log("Original numbers:", nums);

function removeNeg(arr, callback){
    const newArr = [];
    for (const x of arr){
        if (callback(x)){
            newArr.push(x);
        }
    }

    return newArr;
}

const posNums = removeNeg(nums, x => x>=0);     // x => x>=0 is a callback function

console.log("Positive numbers:", posNums);

// NOTE: The callback functions are really useful in asynchronous functions. But, in modern JS,
// we don't use callbacks. Instead, we use Promises and async/await.