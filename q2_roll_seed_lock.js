// Question 2: Roll-Seed Lock
// Student: Utpalakshi Singh | Roll No: SAU/FET(DBM)CSE/2025/063

let N    = parseInt(prompt("Enter N:"));
let seed = parseInt(prompt("Enter seed:"));

let current = N;

for (let i = 0; i < 3; i++) {
  if (current % 2 === 0) {
    current = current / 2 + seed;
  } else {
    current = current * 3 - seed;
  }
}

// Check: final number between 100-999 AND middle digit equals seed
let isBetween = current >= 100 && current <= 999;
let middleDigit = Math.floor(current / 10) % 10;
let middleMatches = middleDigit === seed;

if (isBetween && middleMatches) {
  alert("YES, " + current);
} else {
  alert("NO, " + current);
}
