// 1. Even or Odd Checker
console.log("--- 1. Even or Odd Checker ---");
let number = 7;
if (number % 2 === 0) {
    console.log(number + " is even.");
} else {
    console.log(number + " is odd.");
}

// 2. Age Eligibility Checker
console.log("\n--- 2. Age Eligibility Checker ---");
let age = 50; 
if (age >= 18) {
    console.log("You are eligible to vote");
} else {
    console.log("You are not eligible to vote");
}

// 3. Grade Evaluator
console.log("\n--- 3. Grade Evaluator ---");
let score = 70; 
let grade;

if (score >= 70) {
    grade = "A";
} else if (score >= 60) {
    grade = "B";
} else if (score >= 50) {
    grade = "C";
} else {
    grade = "Fail";
}
console.log("Score: " + score + ", Grade: " + grade);

// 4. Login Validation
console.log("\n--- 4. Login Validation ---");
let username = "admin";
let password = "1234";

// Simulating input
let inputUsername = "amin";
let inputPassword = "1234";

if (inputUsername === username && inputPassword === password) {
    console.log("Login successful");
} else {
    console.log("Invalid credentials");
}

// 5. Product Discount Calculator
console.log("\n--- 5. Product Discount Calculator ---");
let product = {
    name: "Laptop",
    price: 1000,
    isMember: true
};

let finalPrice;

if (product.isMember) {
    finalPrice = product.price * 0.9; // 10% discount
} else {
    finalPrice = product.price;
}

console.log("Product: " + product.name);
console.log("Original Price: $" + product.price);
console.log("Member Status: " + product.isMember);
console.log("Final Price: $" + finalPrice);
