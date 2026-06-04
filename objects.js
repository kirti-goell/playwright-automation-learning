// OBJECTS : a collecgtion of key-value pairs used to store related data


// 1. Creation of object using object literals means {}
// advantages : simple
// disadvantage : it does not act as blue print , suppose humne 1 fun bnaya person1 me or hmare pas obj2 to vo same fun hume copy krna pdega from person1

// const person = {
//   name: "John",
//   age: 25,
//   city: "New York"
// };
// name , age , city are properties (key) and john, 25,new york are values
// console.log(person);
//Accessing Object Properties : we can access by 2 ways
//1. Dot Notation
// console.log(person.name);
// 2. bracket notation
// console.log(person["name"]);
// Adding properties
// person.profession="developer";
// person["salary"]=1000000;
// console.log(person);
// Updating Properties
// person.age = 26;
// person["salary"]=20000000;
// console.log(person);
// deleting properties
// delete person.age;
// delete person["salary"];
// delete person["name"];
// console.log(person);


// Objects with methods
// Methods : When a function is stored as a property of an object, it's called a method.

// 1st syntax
// const person = {
//   name: "John",
//   age: 25,
//   greet: function() {
//     console.log("Hello!");
//   }
// };
// person.greet(); // Hello!
// console.log(person);
// console.log(person.greet()); // hello and undefined , bcs If there is no return, the function returns undefined.

// 2nd syntax
// const person = {
//   name: "John",

//   greet() {
//     console.log("Hello!");
//   }
// };

// person.greet(); // Hello!

// Accessing other properties with this
// Methods can use the object's own data through this.
// const person = {
//   name: "John",

//   greet() {
//     console.log(`Hello, I am ${this.name}`); // ` creates tempelate string and ${} let you put the value of this.name into string 
//   }
// };
// person.greet(); // Hello, I am John


// const person = {
//   name: "John",                  // string value
//   age: 25,                       // number value
//   isStudent: false,              // boolean value
//   hobbies: ["reading", "music"], // array value
//   greet() {                      // function value (method)
//     console.log("Hello");
//   }
// };





/// so now we want something ki han 1 base blue print ho , fr hum usse jitne mrji objects bnaye
// to purani js me means before ES6 functions constructors hote thy hmare pas
// normal function : camel casing like gepApp(),printThis()
// constructor fun : pascal casing like UseThis(), GetThis() and cons fun is resposnsible for creating more objects
// function Person( fname, lname, contact ){ // person is fun constructor
//     this.fname = fname;
//     this.lname = lname;
//     this.contact = contact;
//     this.getName = function(){
//         console.log(this.fname , this.lname);
//     };
// }
// const per1 = new Person("kirti" , "goel" , "99999999"); // per1 is object
// const per2 = new Person("garima", "garg", "88888888");
// per1.getName();
// per2.getName();
// console.log(per1.fname);


// After ES6
// here comes class keyword
// class Person {
//     constructor(fname, lname, contact) { // constructor is used to intialize the data for each object
//         this.fname = fname;
//         this.lname = lname;
//         this.contact = contact;
//     }
//     getName(){ // we can put these methods inside cons also , but its wastage of memeory bcs why to create diff fun for every obj
//         console.log(this.fname , this.lname);
//     };
//     getContact(){
//         console.log(this.contact);
//     };

// }
// const per1 = new Person("kirti" , "goel" , "99999999"); // per1 is object
// const per2 = new Person("garima", "garg", "88888888");
// per1.getName();
// per2.getName();
// per1.getContact();
// per2.getContact();
// console.log(per1.fname);
// console.log(per2.lname);


