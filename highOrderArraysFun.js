// NOTE : WHATEVER STUDYING HERE ARE CALLBACK FUNCTIONS


// NORMAL LOOPS
// const students = ["piyush" , "raghav" , "chetan" , "aman"];
// for(let i=0;i<students.length;i++){
//     console.log(students[i] + " ");
// }

// by for each and for each is a call back fun
// const students = ["piyush" , "raghav" , "chetan" , "aman"];
// function print(n){
//     console.log(n);
// }
// students.forEach(print); //or

// same concept but in one liner
// const students = ["piyush" , "raghav" , "chetan" , "aman"];
// students.forEach((val) => console.log(val));



// .Map which is also a call back fun 
// const students = ["piyush" , "raghav" , "chetan" , "aman"];
// students.map((val) => console.log(val)); // same op as given by forEach

// so whats the diff between for each and .map
// forEach() vs map()

// 1. Return Value
// ----------------------------------
// forEach()  -> returns undefined
// map()      -> returns a new array

// 2. Purpose
// ----------------------------------
// forEach()  -> perform an action
// map()      -> transform data

// 3. Original Array
// ----------------------------------
// forEach()  -> does not create a new array
// map()      -> creates a new array

// 4. Use Cases
// ----------------------------------
// forEach()  -> console.log(), API calls, DOM updates
// map()      -> modify values and store results

// Memory Trick:
// ----------------------------------
// forEach() = "Do something with each item"

// map() = "Convert one array into another array"


// Question create a new array where *2 of its each value
// const arr = [1,2,3,4,5];
// arr.forEach((val) => console.log(val*2)); // give the expected op but for each does not create new array 


// const arr = [1,2,3,4,5];
// function double(val){
//     return val*2;
// }
// let newArr = arr.forEach(double);
// console.log(newArr); // undefined bcs return of forEach is undefined , upar ans isliye aya kyunki console kia

// so we will use map
// const arr = [1,2,3,4,5];
// function double(val){
//     return val*2;
// }
// let newArr = arr.map(double);
// console.log(newArr); // will return new array

// find()  → returns the first matching value
// some()  → returns true or false

// const arr = [1,2,3,4,5];
// let ans = arr.find((num) => num===4);
// console.log(ans); // 4

// if not the no. exists then undefined
// const arr = [1,2,3,4,5];
// let ans = arr.find((num) => num===10);
// console.log(ans); // undefined

// const arr = [1,2,3,4,5];
// let ans = arr.some((num) => num===4);
// console.log(ans); // true

// const arr = [1,2,3,4,5];
// let ans = arr.findIndex((num) => num===4);
// console.log(ans); // 3

// if not the no. exists then -1
// const arr = [1,2,3,4,5];
// let ans = arr.findIndex((num) => num===10);
// console.log(ans); // -1


// const arr = [1,2,3,4,5];
// console.log(arr.some(4)); // error bcs some() expects callback fun not value 4

// const arr = [1,2,3,4,5];
// console.log(arr.includes(3)); // true, includes is not a callback fun and it returns boolean 

// suppose i want array of even nos only
// const arr = [1,2,3,4,5,6,7,8];
// const newArr = arr.filter((num) => num%2==0);
// console.log(newArr);

// slice returns new array , not make modifications in original array
// suppose i want small part of array , so, i will use slice
// const arr = [1,2,3,4,5,6,7,8];
// const newArr = arr.slice(1,5); // means from 1 index to 4 index it will return
// console.log(newArr);
// const newArr = arr.slice(5); // in this case it will consider 5 as starting index and will give the whole array after this index including it
// console.log(newArr);
// const newArr = arr.slice(5,); // means from 1 index to 4 index it will return (,5) is invalid syntax
// console.log(newArr); // same as above

// splice : delete ele from array
// it make modofications in new array
// const arr = [1,2,3,4,5,6,7,8];
// const newArr = arr.splice(1,5); 
// console.log(arr);
// console.log(newArr);