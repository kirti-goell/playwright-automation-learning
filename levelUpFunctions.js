// Sum of nos. when we dont know how much nos we can get as parameters
// function sumNo(){
//     let ans = 0;
//     for(let i=0;i<arguments.length;i++){ // arguments is a special array-like object vailable inside regular functions that contains all the arguments passed to that function.
//      ans += arguments[i];
//     }
//     return ans;
// }
// let res = sumNo(10,20,30,40,50);
// console.log(res);


// to understand how arguments looks like you can runt this
// function showArgs(){
//     console.log(arguments);
// }
// showArgs(10, 15,20, 25, 30,35, 40);

// arguments has:
// 1. arguments.length
// 2. arguments[0],arguments[1],...

// arguments does not have
// arguments.push(10);   // Error
// arguments.map();      // Error
// arguments.forEach();  // Error

// but we can convert arguments into arrays
// function demo() {
//     let arr = Array.from(arguments);
//     console.log(arr);
// }
// demo(10,20,30);


// Modern alternative of arguments is rest parameters / spread operator
// function sumNo(...nums){ // here we can give any name to nums
//     let ans = 0;
//     for(let i = 0; i < nums.length; i++){
//         ans += nums[i];
//     }
//     return ans;
// }
// let res = sumNo(10,20,50,100,200,700);
// console.log(res);


// arguments
// Available in regular functions.
// Contains all passed arguments.
// Array-like object.
// Has indexes and length.
// Not a real array.
// Not available in arrow functions.


// Rest Parameter (...args)
// Modern ES6 feature.
// Collects all arguments into a real array.
// Preferred over arguments.
// Works cleanly with array methods.


// to know how rest parameter looks like
// function test(...args){
//     console.log(args);
// }
// test(10,20,36);