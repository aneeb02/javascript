// variables

/*
3 types of variables in JS:

1. let
2.const
3. var

*/

// can start with letters and contain other letters, numbers, symbols
let myCar = "Toyota";
// let 123 = "Hello"; // this is not valid because variable names cannot start with numbers

// Can start variable names with _ like _myName = "Aneeb" although this is a conventional practice for naming private variables.
let _myName = "Aneeb";


// Can also start with symbols, for example $ like $$$ = 1000 but its not a good practice, and is used as an alias for the main function. 
let $$$ = 1000;
let $myBalance = 50000;

// let is used to declare variables that can be reassigned later.

// variables declared with let are block-scoped, meaning they are only accessible within the block they are defined in.
// cannot be redeclared, but can be updated.

console.log(myCar);

// update later on...
myCar = "Honda";
console.log(myCar);

// const is used to declare variables that have a fixed value. No reassignment is allowed.
// MUST be assigned a value at time of declaration.
const myName = "Aneeb";
const PI = 3.14159;
console.log(PI);

const e = 2.71828;

let total = PI + e;
console.log(total); //can add two const variables together


const str1 = "Hello";
const str2 = "World";
const opening = str1 + " " + str2; // can concatenate two const variables together
console.log(opening);


// var is the old way of declaring variables, and it has some quirks. It is function-scoped and can be redeclared and updated.
// never use var if you can use let or const.


//can declare multiple variables in one line as well
const bread = "Bread", price = 220, quantity = 1;

//can also be multi-line
const milk = "Milk", 
mprice = 250, 
mquantity = 3;

console.log(milk, mprice, mquantity);

// const arrays
const cars = ["Toyota", "Honda", "Ford"];
console.log(cars);

// can still modify the contents of the array and add items to it.
cars.push('BMW');
console.log(cars);
// modify
cars[1] = 'Kia';
console.log(cars);

//cannot reassign the entire array though
// cars = ["Audi", "BMW", "Mercedes"]; // this will throw an error because we cannot reassign a const variable

// can also create const objects, and modify their properties but cannot reassign the entire object.
const person = {
    name: "Aneeb",
    age: 24,
    city: "Lahore"
}
console.log(person);

// modify properties
person.city = "London";

console.log(person);

/*

person = {
    name: "Hussain",
    age: 24,
    city: "Lahore"
}; // this will throw an error because we cannot reassign a const variable

*/


/*
total 8 types of variables in JS:
1. String
2. Number
3. Boolean
4. Null
5. Undefined
6. Object
7. Symbol
8. Bigint
*/

// String
let color = "Yellow";
let lastName = "Johnson";

// Number
let length = 16;
let weight = 7.5;

// BigInt
let x = 1234567890123456789012345n;
let y = BigInt(1234567890123456789012345)

// Boolean
let x1 = true;
let y1 = false;

// Object
const man = {firstName:"John", lastName:"Doe"};

// Array object
const vehicles = ["Saab", "Volvo", "BMW"];

// Date object
const date = new Date("2022-03-25");

// Undefined
let x2;
let y2;

// Null
let x3 = null;
let y3 = null;

// Symbol
const x4 = Symbol();
const y4 = Symbol();
console.log(x4 === y4); // this will return false because each symbol is unique
console.log(x4);


let x5 = 0;
x5 ??= 10;

console.log(x5); // this will return 0 because is already initialized with a value of 0

