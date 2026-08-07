let P = 40000;   // Principal amount
let r = 0.0772;  // Annual interest rate (7.72%) with 7.72% output//49998 and with7.73 output 50012
let n = 1;       // Interest compounded once per year
let t = 3;       // Time in years

let A = P * Math.pow((1 + (r / n)), (n * t));

console.log("The compound interest after " + t + " years is " + A.toFixed(0));

let container = document.getElementById("container");

// Display the result
container.textContent = "The compound interest after " + t + " years is " + A.toFixed(0);
