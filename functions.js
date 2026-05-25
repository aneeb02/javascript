function greet(name) {
    return `Hello, ${name}!`;
}

let greeting = greet("Aneeb");
console.log(greeting);

function toCelsius(fahrenheit) {
  return (5/9) * (fahrenheit-32);
}

let value = toCelsius;
console.log(value); //stores the function itself, not the result of the function
console.log(toCelsius(100));  //stores the result of the function



