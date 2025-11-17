
// "As we have just seen, you know a function that calculates the monthly interest rate of an investment.
// - You must send as arguments to the function:
// - Current value of the investment
// - Initial value of the investment
// - Time in months that the amount is invested
// - The function must RETURN the interest rate, already formatted. Example: 2.5%.
// Follow the formula below to help you with the calculation:
// Rate = (Current value of the investment - Initial value invested) / Initial value invested * 100 / Time invested"

let calculateInterestRate = (currentValue, initialValue, months) => {
    let interestRate = ((currentValue - initialValue) / initialValue * 100) / months;
    return `${interestRate.toFixed(2)}%`;
};

console.log(calculateInterestRate(1200, 1000, 6)); // Example usage of the function