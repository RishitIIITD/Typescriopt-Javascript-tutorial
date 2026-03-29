// find() returns the first item that matches a condition. Unlike filter(), it gives just 1 item, not an array
const users = [
    {id: 1, name: "Alice"},
    {id: 2, name: "Bob"}
];

console.log("Users:", users);

const user = users.find(u => u.id == 2);

console.log("User with id 2:", user);