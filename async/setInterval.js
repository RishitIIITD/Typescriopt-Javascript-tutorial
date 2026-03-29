// Specify a callback function to be executed for each interval
function myFunc(){
    let d = new Date();
    console.log("Hours: " + d.getHours() + ", Minutes: " + d.getMinutes() + ", Seconds: " + d.getSeconds());
}

// setInterval(callback, delay (in ms)): callback function will be called repeatedly at the specified delay
// It doesn't block the execution of other code
setInterval(myFunc, 1000);       // Specify a callback function to be executed every 1000 ms (1 second)