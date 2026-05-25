// for loops
for (let i=0; i< 5; i++){
    console.log(i);
}

cars = ["BMW", "Volvo", "Saab", "Ford", "Fiat", "Audi"];

// standard for loop
console.log("\nStandard for loop:");
let text = "";
for (let i=0; i< cars.length; i++){
    //console.log(cars[i]);
    text += cars[i] + '\n';
}
console.log(text);

// for in loop
console.log("\nFor in loop:");
for (car in cars){
    console.log(cars[car]);
}

for (const index in cars){
    console.log(index);
}

// for of loop
for (const car of cars){
    console.log(car);
}


// while loops
let i = 0;
console.log("\nWhile loop:");
while( i <cars.length){
    console.log(cars[i]);
    i++;
}

