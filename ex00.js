// - Write a program that calls a function with a number as an argument. The function should print the numbers from 1 up to the given number.


let maxNumber = function (maxNumber) {
  for (let i = 1; i <= maxNumber; i++) {
    console.log(i);
  }
};

maxNumber(10);
