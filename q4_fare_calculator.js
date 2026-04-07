// Question 4: Fare Calculator
// Student: Utpalakshi Singh | Roll No: SAU/FET(DBM)CSE/2025/063

let base        = parseInt(prompt("Enter base:"));
let distance    = parseInt(prompt("Enter distance:"));
let minutesLate = parseInt(prompt("Enter minutesLate:"));
let seed        = parseInt(prompt("Enter seed:"));

// Step 1: base fare
let fare = base + 7 * distance;

// Step 2: late penalty
if (minutesLate > 15) {
  fare += 20;
}

// Step 3: long distance surcharge (10% of current fare, floored)
if (distance > 10) {
  fare += Math.floor(0.10 * fare);
}

// Step 4: seed adjustment
if (seed % 2 !== 0) {
  fare -= seed;
} else {
  fare += seed;
}

// Step 5: round up to nearest multiple of 5
if (fare % 5 !== 0) {
  fare = fare + (5 - (fare % 5));
}

alert(fare);
