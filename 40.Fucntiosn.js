// Variables
let a = 10;
let b = 20;

// Function Expression
const AddData = function () {
    console.log(`Addition: ${a + b}`);
};

// Call the function
AddData();


// Arrow Function
const Add = (a, b) => a + b;

console.log("Addition using Arrow Function:", Add(10, 20));


// Callback Function
function greet(name) {
    console.log(`Hello ${name}`);
}

function processUser(callback) {
    const name = "Irshad";
    callback(name);
}

// Passing greet as a callback
processUser(greet);