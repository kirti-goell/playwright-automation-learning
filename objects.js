// OBJECTS : a collecgtion of key-value pairs used to store related data


// 1. Creation of object using object literals means {}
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
const person = {
  name: "John",
  age: 25,
  greet: function() {
    console.log("Hello!");
  }
};
person.greet(); // Hello!
console.log(person);
console.log(person.greet());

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