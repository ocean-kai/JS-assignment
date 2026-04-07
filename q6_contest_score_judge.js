// Question 6: Contest Score Judge
// Student: Utpalakshi Singh | Roll No: SAU/FET(DBM)CSE/2025/063

let a = parseInt(prompt("Enter correct answers (a):"));
let b = parseInt(prompt("Enter partially correct answers (b):"));
let c = parseInt(prompt("Enter wrong answers (c):"));

// Step 1: compute raw score
let score = 3 * a + b - 2 * c;

// Step 2: if negative, clamp to 0
if (score < 0) {
  score = 0;
}

// Step 3: penalty for more than 50 total questions
if (a + b + c > 50) {
  score -= 10;
}

// Step 4: determine status
let status = score >= 60 ? "PASS" : "FAIL";

alert(score + ", " + status);
