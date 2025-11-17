// - Write a program that calls a function with a number between 1 and 10. The function should display the multiplication table for that number from 1 to 10.


const multiplicationTable = (number) => {
    if(number <= 10 && number >= 1) {
    for (let i = 1; i <= 10; i++) {
        console.log(`${number} x ${i} = ${number * i}`);
    }
} else {
    console.log("Please enter a number between 1 and 10.");
}
}

multiplicationTable(7);