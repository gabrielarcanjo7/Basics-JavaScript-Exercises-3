// Write a program that calls a function with two numbers as arguments, and the function should indicate which number is greater.

let whichBigger = (a, b) => {
  if (a > b) {
    console.log(`${a} is bigger than ${b}`);
  } else if (a === b) {
    console.log(`${a} is equal to ${b}`);
  } else {
    console.log(`${a} isn't bigger than ${b}`);
  }
};

whichBigger(10, 5);
whichBigger(5, 10);
whichBigger(5, 5);
