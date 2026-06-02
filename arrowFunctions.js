// ARROW FUNCTIONS

// SYNTAX of normal functions
// function sayHi(){
//     console.log("hi"); // hi
// }
// sayHi(); // fun called

// SYNTAX of arrow functions
// const sayHi = () => {
//     console.log("hi"); // hi
// };
// sayHi();

// SYNTAX of arrow functions with parameters
// const add = (a,b) =>{
//     return a+b;
// };
// console.log(add(6,7));

// as in above example there is no body inside fun , we have only is return , so we can also write it this way
// const add = (a,b) => a+b; // ONE LINER
// console.log(add(2,3));



// const add = (a,b) => {
//     a+b;
// };
// console.log(add(2,3)); // undefined bcs fun is not returning anything


// arguments(array like objects) is not available in arrow functions but rest Parameers we can use 
// const test = (...args) => {
//     console.log(args);
// }
// test(10,20,36);

// HOISTING

// sayHere();
// function sayHere(){
//     console.log("hi"); // hi
// }

// but the above concept does not works in arrow fun
// sayHere();
// const sayHere = () => {
//     console.log("hi"); // error
// }

// This keyword

// IN Regular function:
// 'this' refers to the object that calls the function.
// Here obj.myFunction() is called by obj,
// therefore this.value = obj.value = 20.

// const obj = {
//     value : 20,
//     myFunction : function(){
//         console.log(this.value); // 20
//     }
// };
// obj.myFunction();

// In Arrow function:
// Arrow functions do not have their own 'this'.
// They inherit 'this' from the surrounding scope.
// In a browser global scope, 'this' may refer to window,
// so this.value becomes window.value, which is usually undefined.

// const obj = {
//     value : 20,
//     myFunction : () => {
//         console.log(this.value); // undefined
//     }
// };
// obj.myFunction();