// You can only have 1 default export per file.
const message = () => {
    const name = "Jesse";
    const age = 40;
    return name + ' is ' + age + ' years old.';
};

export default message;     // Use the "default" keyword