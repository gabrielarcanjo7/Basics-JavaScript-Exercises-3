// - Write a program that calls a function to display the current year.

let currentYear = () => {
    let year = new Date().getFullYear();
    return console.log(`Current year: ${year}`);
}

currentYear();