/*
  JAVASCRIPT CONDITIONAL STATEMENTS
  Teaching demo: if, if/else, and if/else if/else

  HOW TO TEACH WITH THIS FILE:
  1. Explain one section at a time.
  2. Ask students to predict the output BEFORE running the code.
  3. Run the code and compare the result with their predictions.
  4. Change the variable values and run it again.

  Open the browser developer tools and select the Console tab
  to see the messages printed by console.log().
*/


// --------------------------------------------------
// 1. THE if STATEMENT
// --------------------------------------------------

// An if statement runs a block of code only when its
// condition evaluates to true.
//
// Everyday example:
// IF it is raining, bring an umbrella.

console.log("DEMO 1: The if statement");

let isRaining = true;

if (isRaining) {
  // This message runs because isRaining is true.
  console.log("Bring an umbrella!");
}

// Ask students:
// "What do you think happens if isRaining is false?"
// Try changing true to false and run the code again.


// --------------------------------------------------
// 2. THE if / else STATEMENT
// --------------------------------------------------

// if/else gives our program two possible paths:
// - The if block runs when the condition is true.
// - The else block runs when the condition is false.

console.log("\nDEMO 2: The if / else statement");

isRaining = false;

if (isRaining) {
  console.log("Bring an umbrella!");
} else {
  console.log("No umbrella needed!");
}

// Teaching note:
// The else keyword does not have a condition.
// It runs when the if condition is false.


// --------------------------------------------------
// 3. THE if / else if / else STATEMENT
// --------------------------------------------------

// Use else if when there are more than two possible
// outcomes. JavaScript checks each condition in order.
// The first true condition runs; the remaining branches
// are skipped.

console.log("\nDEMO 3: The if / else if / else statement");

let temperature = 75;

if (temperature >= 85) {
  console.log("It's hot!");
} else if (temperature >= 65) {
  console.log("The weather is nice!");
} else {
  console.log("It's cold!");
}

// Ask students:
// "What message will print if temperature is 50?"
// Change 75 to 50, then run the code again.


// --------------------------------------------------
// 4. PREDICT THE OUTPUT
// --------------------------------------------------

// Pause here and ask students to predict the output.
// Do not run this section until they have had a moment
// to think about the condition.

console.log("\nDEMO 4: Predict the output");

let age = 22;

if (age >= 21) {
  console.log("You are 21 or older.");
} else {
  console.log("You are under 21.");
}

// Ask:
// "Which message will appear when age is 22?"
// "What if we change age to 18?"
// Try both values and explain the result.


// --------------------------------------------------
// 5. STUDENT CODING CHALLENGE
// --------------------------------------------------

// Scenario:
// A teacher wants to check whether a student passed.
//
// Requirements:
// - If the score is 70 or higher, print "You passed!"
// - Otherwise, print "Keep practicing!"
//
// Teaching idea:
// Before revealing the solution, temporarily comment
// out the solution and invite students to write it.

console.log("\nDEMO 5: Student coding challenge");

let score = 85;

// SOLUTION:
if (score >= 70) {
  console.log("You passed!");
} else {
  console.log("Keep practicing!");
}

// Test these values:
// 65 -> "Keep practicing!"
// 70 -> "You passed!"
// 95 -> "You passed!"
//
// Ask: "Why does a score of exactly 70 count as passing?"
// Explain that >= means "greater than or equal to."


// --------------------------------------------------
// QUICK RECAP
// --------------------------------------------------

// if       -> runs code when a condition is true.
// else if  -> checks another condition.
// else     -> runs when none of the earlier conditions
//             were true.
//
// A condition is an expression that evaluates to true
// or false. Conditional statements let programs respond
// differently depending on that result.

console.log("\nLesson complete! Try changing the values and experimenting.");
