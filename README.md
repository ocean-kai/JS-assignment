# JS-Assignment — Assignment 4
**Course:** Fundamentals of Web Design (CSE 106)  
**Student:** Utpalakshi Singh  
**Roll No:** SAU/FET(DBM)CSE/2025/063  
**University:** South Asian University  

---

## File Structure

| File | Question |
|------|----------|
| `q1_digit_gatekeeper.js` | Q1 – Digit Gatekeeper |
| `q2_roll_seed_lock.js` | Q2 – Roll-Seed Lock |
| `q3_mirror_corridor.js` | Q3 – Mirror Corridor |
| `q4_fare_calculator.js` | Q4 – Fare Calculator |
| `q5_skipping_numbers.js` | Q5 – Skipping Numbers |
| `q6_contest_score_judge.js` | Q6 – Contest Score Judge |

---

## Q1 – Digit Gatekeeper
**Approach:** Iterate through every integer x in [L, R]. For each x, check three conditions: divisibility by K, no zero digits, and whether the digit sum is prime. The isPrime helper uses trial division up to √n. Count and display qualifying integers.  
**Time Complexity:** O((R−L) × K × log(x)) — roughly O(R) for the range, O(log x) per digit-sum check, O(√digitSum) for primality.

---

## Q2 – Roll-Seed Lock
**Approach:** Apply the transformation rule exactly 3 times starting from N. After the loop, verify the result lies in [100, 999] and that its middle (tens) digit equals seed. Extract the middle digit via `Math.floor(n / 10) % 10`.  
**Time Complexity:** O(1) — fixed 3 iterations.

---

## Q3 – Mirror Corridor
**Approach:** Starting from X = 0, compute N + X and check two properties: palindrome (reverse the string and compare) and divisibility by K. Return the first X that satisfies both, or -1 if none found within 0 ≤ X ≤ 100,000.  
**Time Complexity:** O(100,000 × d) where d is the number of digits in N + X — effectively O(1) for practical input sizes.

---

## Q4 – Fare Calculator
**Approach:** Apply each fare rule sequentially in the exact order specified: base formula → late penalty → distance surcharge (on the already-updated fare) → seed adjustment → ceiling to nearest multiple of 5. The ceiling step uses `fare + (5 - fare % 5)` when `fare % 5 !== 0`.  
**Time Complexity:** O(1) — a fixed sequence of arithmetic operations.

---

## Q5 – Skipping Numbers
**Approach:** The divisor is `seed + 2`. Increment m one at a time; if m is not divisible by the divisor, add it to the running sum. Stop as soon as sum ≥ N. Print m and sum.  
**Time Complexity:** O(m) where m is the answer — grows roughly as O(√N) since the sum of non-skipped numbers up to m is approximately m²/2.

---

## Q6 – Contest Score Judge
**Approach:** Compute `score = 3a + b − 2c`. Clamp to 0 if negative. Subtract 10 if total questions exceed 50. Classify as PASS (score ≥ 60) or FAIL.  
**Time Complexity:** O(1) — constant number of arithmetic checks.
