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

console.log(myCar);

// update later on...
myCar = "Honda";
console.log(myCar);

//const is used to declare variables that have a fixed value. No reassignment is allowed.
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
