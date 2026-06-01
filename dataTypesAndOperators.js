// Data Types in JS

// 1. NUMBERS
// let a = 10; // number
// let b = 20.5; // still a number , not float 
// console.log(typeof(a));
// console.log(typeof(b));
// console.log(a+b); // 30.5
// console.log(a+b+10);//40.5
// console.log(a-b+10); //-0.5
// console.log('1' + 1); // 11
// console.log('1' + '1'); // 11
// console.log(1 + 1); //2
//console.log('a' * 1); // NAN
//console.log('a'+1); // a1

// Ques convert '123' into number i.e. 123
// console.log('123' * 1); //123

// 2. STRINGS

// let a = "Kirti";
// let b = 'Kirti';
// // console.log(a);
// // console.log(b); // we can write in single quotes as well in JS
// // console.log(typeof(b));
// console.log(a+" "+b); // or you can use ' '


// 3. Booleans := only 2 values true->1 and false->0

// let islogged = true; 
// console.log(islogged + 10); // 1 + 10 = 11
// let isNew = false;
// console.log(isNew + 10); // 0 +10 = 10


// 4. Null
// let ifFormFilled = null; // khi na khi space to li hai isne memory me

// 5. Undefined
// let a = undefined; // not taken space in memory , mtlb bilkul khtm hai

// 6. Objects

// const details = {
//     name : "Kirti",
//     degree : "BTech",
//     age : 21
// };
// console.log(details); // will print whole object
// console.log(details.name); // will print particular value of object

// const details = {
//     name : "Kirti",
//     degree : "BTech",
//     age : 21,
//     extra : undefined // also can enter null and for both the cases undefined and null will give the same object as created here
// };
// console.log(details); // will print whole object
// console.log(details.extra); // undefined