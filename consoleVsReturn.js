// 1. CONSOLE
// => Print/output something to the console
// => Does not send value to where the function was called
// => Used for debugging and checking values
// => Function continues executing
// => Returns undefined itself

// function sum(a,b){
//     console.log(a+b);
// };
// sum(2,3); // 5 


// 2. RETURN
// => Does not Print/output something to the console
// => send value to where the function was called
// => once return executes , the function stops
// => The returned value can be stored in a variable, used in calculations, or passed to another function.

// function sum(a,b){
//     return a+b;
// };
// //console.log(sum(3,3));
// //or
// let res = sum(3,4);
// console.log(res);

//QUESTIONS

// function multiply(a, b) {
//     console.log(a * b); // 8
// }
// let result = multiply(2, 4);
// console.log(result); // undefined as there is no value stored in result


// function greet() {
//     console.log("Hello"); // Hello
// }
// let message = greet();
// console.log(message); // undefined

// Return is powerful and composable as its value is stored and can be used anywhere 

// function test() {
//     console.log("A"); // A
//     return "Done";
//     console.log("B"); // it will never be printed as return statement comes before this console
// }
// test();

