// Higher-Order Function (HOF) is a function that:
// 1. Takes another function as an argument, or
// 2. Returns a function, or
// 3. Both.

// upto now what we were doing is
// function addNum(a,b){
//     return a+b;
// };
// console.log(addNum(2,3));

// now
// function addNum(a,b,cb){ // cb means call back fun
//     const ans = a+b;
//     cb(ans); // call the function stored in cb and pass the ans to it
// }
// addNum(2,3,function(val){
//     console.log(val);
// });// if this syntax looks tough then 

// function showRes(value){
//     console.log(value);
// }
// addNum(2,3,showRes);

//for arrow fun
// addNum(2,3 ,(val) => console.log(val));

// Why is it called a Callback?
// Because you're passing a function to another function and saying:
// "After you're done, call this function."

// callback func also can return normal as well as arrow func
function addNum(a,b,cb){ 
    const ans = a+b;
    cb(ans); 
    return () => console.log(ans); // returning arrow fun jo console.log krta hai
}
let showOp = addNum(2,3, () => { });// yhn tak koi op nhi aega
showOp(); // ab aega op isko likhte hi

// we use callback jhn hamara task time le rha ho jada





