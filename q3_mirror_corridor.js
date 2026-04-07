// Question 3: Mirror Corridor
// Student: Utpalakshi Singh | Roll No: SAU/FET(DBM)CSE/2025/063

function isPalindrome(n) {
  let s = n.toString();
  return s === s.split("").reverse().join("");
}

let N = parseInt(prompt("Enter N:"));
let K = parseInt(prompt("Enter K:"));

let result = -1;

for (let X = 0; X <= 100000; X++) {
  let val = N + X;
  if (isPalindrome(val) && val % K === 0) {
    result = X;
    break;
  }
}

alert(result);
