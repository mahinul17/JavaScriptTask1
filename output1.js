// Employee: Rahim
// Total Salary = 5300
// High Salary
// First 3 Numbers
// 1
// 2
// 3
// Rahim works in company
// Final Salary: 5300

function calculateSalary(name, salaryStr){

let salary = Number(salaryStr); // "4800" -> 4800

let bonus = 500;

let total = salary + bonus; // 4800 + 500 = 5300

let text = "Employee: " + name;

console.log(text); // Employee: Rahim

console.log("Total Salary =", total); // Total Salary = 5300

if(total > 5000){
console.log("High Salary"); // High Salary
}
else{
console.log("Low Salary");
}

console.log("First 3 Numbers"); // First 3 Numbers

for(let i = 1; i <= 3; i++){
console.log(i); // 1 2 3
}

let message = name + " works in company";

console.log(message); // Rahim works in company

return total;

}

let result = calculateSalary("Rahim","4800");

console.log("Final Salary:",result); // Final Salary: 5300