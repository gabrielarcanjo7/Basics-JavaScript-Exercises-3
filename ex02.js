// Write a program that calls a function to show the current time.

let currentHour = () => {
    let hour = new Date().toLocaleTimeString('pt-BR');
    return console.log(`Current hour: ${hour}`);
}

currentHour();