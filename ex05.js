// The city hall of a city conducted a survey among its inhabitants, collecting data on salary and number of children.
// The city hall wants to know:
// - the average salary of the population;
// - the average number of children;
// - the highest salary;
// - the percentage of people with salary up to one minimum wage (R$1412.00).
// The end of data reading will occur when a negative salary is entered.
// – Implement this using a function!

function citySurvey() {
    let totalSalary = 0;
    let totalChildren = 0;
    let highestSalary = 0;
    let peopleCount = 0;
    let minWageCount = 0;

    const MINIMUM_WAGE = 1412;

    while (true) {
        let salary = Number(prompt("Enter the salary (or a negative number to finish):"));
        if (salary < 0) break;

        let children = Number(prompt("Enter the number of children:"));

        totalSalary += salary;
        totalChildren += children;
        peopleCount++;

        if (salary > highestSalary) highestSalary = salary;
        if (salary <= MINIMUM_WAGE) minWageCount++;
    }

    if (peopleCount > 0) {
        let averageSalary = totalSalary / peopleCount;
        let averageChildren = totalChildren / peopleCount;
        let percentageMinWage = (minWageCount / peopleCount) * 100;

        let result = {
            "Highest salary": `R$${highestSalary}`,
            "Average salary": `R$${averageSalary.toFixed(2)}`,
            "Average children": averageChildren.toFixed(2),
            "Percentage up to minimum wage": `${percentageMinWage.toFixed(2)}%`
        };

        console.log(result);
    } else {
        console.log("No data was entered.");
    }
}

citySurvey();