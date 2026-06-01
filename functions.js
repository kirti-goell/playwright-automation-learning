// Functions := A reusable block of code that can performs task

// Without Functions
// console.log("Welcome Kirti");
// console.log("Welcome Goel");
// console.log("Welcome Gupta");

// With functions
// function welcome(name){
//     console.log("Welcome " + name);
// };
// welcome("Kirti");
// welcome("Goel");
// welcome("Gupta");

// Function creating
// function greet() {
//     console.log("Hello");// no output
// } 

// Function calling
// function greet() {
//     console.log("Hello"); // Hello
// }
// greet();

// Parameter vs Argument
// PARAMETER => the varibale passed inside function definition
// ARGUMENT => the actual value passed during function called
// in above example : name is parameter and kirti is argument


// Execution Flow
// function add(a, b) {
//     console.log(a + b);
// }
// add(2, 3);
// What js does?
// step 1 : stores fun in memory
// step 2 : sees function call add(2,3);
// step 3 : assign variables locally , a=2,b=3
// step 4 : executes console.log
// step 5 : func finishes and local memory is removed

// function add(a, b) {
//     return a + b;
// }
// console.log(add(2, 3) + add(4, 1)); // 10

// function one() {
//     return 1;
// }
// function two() {
//     return one() + 1;
// }
// console.log(two()); // 2


// function greet(name) {
//     console.log("Hello " + name); // hello kirti
//     return "Done";
// }
// let result = greet("Kirti");
// console.log(result); // done


// let username = "Kirti";
// function greet() {
//     let message = "Hello";
//     console.log(username); // kirti
//     console.log(message); // hello
// }
// greet();
// console.log(username); // kirti
// console.log(message); // ReferenceErr : message is not defined

// undefined
// Variable exists , but has no value
// let x;
// console.log(x);

// ReferenceErr : message is not defined
// variable hi ni exist krta 
//console.log(y);