// Variables

// Naming convention allowed
// firstname
// FirstName ------> when first letter is capital then it is used for classes
// firstName -----> Preferred (cammel casing)
// firstname
// first123
// first_name 
// first123n
// _first
// $first

//Naming convention not allowed
// 1name
// name#first // or any other special character except _ you can't enter in between
//fi rst


console.log("JS file loaded");

// VAR -> functional , global scope it ignores {}

// var age = 22;
// console.log(age);

// var num1 = 10;
// var num2 = 20;
// console.log(num1+num2);

// JS is Loosely Typed language which means for example
// var x = 10;
// x = "Kirti";
// console.log(x); // earlier x stored integer but now string 

// function test() {
//   var x = 10;
//   console.log(x); // 10
// }
// test();
// console.log(x); // ❌ error , because now there is nothing in stack , memory is destroyed

// console.log(a);
// var a = 10;  // undefined

// var x = 5;
// {
//   var x = 10;
// }
// console.log(x); // 10

// if(true){
//     var x = 10;
// }
// console.log(x); // 10

// // LET -> same as var but the diff is it respects {} and it has block / local scope

// if(true){
//     let x = 10;
// }
// console.log(x); //reference error 

// // CONST --> same scope as let but can not modify its value

// const age = 20;
// console.log(age); // 20

// const age = 20;
// age = 10;
// console.log(age); // type error

// // IT IS MUST TO INITIALIZE CONST WITH DECLARATION

// //const age;
// // age = 20;
// // console.log(age); // incorrect syntax

// const age = 20;
// console.log(age); //this is corrected one

// But we can perform operation in value of age

// const age = 20;
// console.log(age + 10);//30

// they all will give error
// const age = 20;
// console.log(age++);

// const a = 20;
// console.log(a--);

// const e = 20;
// console.log(e*2);