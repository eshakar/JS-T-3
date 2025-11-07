// Level 1 – Pure Beginner Practice

/* 1. Ask user’s age and check if eligible to vote
If age >= 18 → “Eligible”, else → “Not eligible” */

let age = prompt("Enter your age:");

function AgeVerification(age) {
    if (age >= 18) {
        console.log("Eligible");
    } else {
        console.log("Not eligible");
    }
}

AgeVerification(age);

/* 2. Print multiplication table of 5
Use loop to print 5 × 1 to 5 × 10. */

let tableNum = prompt("Enter a number to print its multiplication table:");
function MultiplicationTableOf5(tableNum) {
    for (let i = 1; i <= 10; i++) {
        console.log(`${tableNum} x ${i} = ${tableNum * i}`);
    }
}
MultiplicationTableOf5(tableNum);

/* 3. Count how many numbers between 1 and 15 are greater than 8
Loop and count conditionally. */

function CountGreaterThan8() {
    let count = 0;
    for (let i = 1; i <= 15; i++){
        if (i > 8){
            count++;
        }
    }
    console.log(`Count of numbers greater than 8 between 1 and 15 is: ${count}`);
}

CountGreaterThan8();

/* 4. Ask user for password and print access status
Hardcoded correct password. Compare with user input. */

let correctPassword = "secure123";
let userPassword = prompt("Enter the password:");

function CheckPassword(userPassword) {
    if (userPassword === correctPassword) {
        console.log("Access granted");
    } else {
        console.log("Access denied");
    }
}

CheckPassword(userPassword);


// Level 2 – Slightly Tougher but Logical

/* 1. Allow only 3 attempts to enter correct password
If user gets it right early, stop. If not → “Account locked” */

let correctPass = "secure123";
let attempts = 3;

function PasswordWithAttempts() {
    for (let i = 0; i < attempts; i++) {
        let userPassword = prompt("Enter the password:");
        if (userPassword === correctPass) {
            console.log("Access granted");
            return;
        }
        console.log("Incorrect password, try again.");

    }
    console.log("Account locked");
}

PasswordWithAttempts();

/* 2. Ask user for words until they type “stop”. Count how many times they typed “yes”
Loop until "stop" is typed. Count "yes". */

function CountYesUntilStop() {
    let cntYes = 0;
    while (true) {
        let userInput = prompt("Enter a word (type 'stop' to end):");
        if (userInput.toLowerCase() === "stop") {
            break;
        }
        if (userInput.toLowerCase() === "yes") {
            cntYes++;
        }
    }
    console.log(`Count of "yes" typed: ${cntYes}`);
}
CountYesUntilStop();


/* 3. Print numbers divisible by 7 from 1 to 50
Use modulo % and loop. */

function PrintDivisibleBy7() {
    for (let i = 1; i <= 50; i++) {
        if (i % 7 === 0) {
            console.log(i);
        }
    }
}
PrintDivisibleBy7();

/* 4. Sum of all odd numbers from 1 to 30
Add only odd numbers. Print final sum. */

function SumOfOddNumbers() {
    let sum = 0;
    for (let i = 1; i < 31; i++) {
        if (i % 2 === 1) {
            sum += i;
        }
    }
    console.log(`Sum of odd numbers from 1 to 30 is: ${sum}`);
}
SumOfOddNumbers();

/* 5. Keep asking number until user enters an even number
Use while loop. Stop only if input is even. */

function AskUntilEven() {
    while (true) {
        let userNum = +prompt("Enter a number (even number to stop):");
        if (userNum % 2 === 0) {
            break;
        }
        console.log("Odd number entered, try again.");  
    }
}
AskUntilEven();

/* 6. Print numbers between two user inputs
Input start and end using prompt() → print all between. */

let startNum = +prompt("Enter the start number:");
let endNum = +prompt("Enter the end number:");

function PrintNumbersBetween(startNum, endNum) {
    for (let i = startNum; i <= endNum; i++) {
        console.log(i);
    }
}
PrintNumbersBetween(startNum, endNum);

/* 7. Print only first 3 odd numbers from 1 to 20
Use loop. Stop with break after 3 odd prints. */

function PrintFirstThreeOdds() {
    let count = 0;
    for (let i = 1; i <= 20; i++) {
        if (i % 2 === 1) {
            console.log(i);
            count++;
        }
        if (count === 3) {
            break;
        }
    }
}

PrintFirstThreeOdds();

/* 8. Ask user 5 numbers. Count how many are positive
Use loop + condition + counter. */

function CountPositiveNumbers() {
    let positiveCount = 0;
    for (let i = 0; i < 5; i++) {
        let userNum = +prompt("Enter a number:");
        if (userNum > 0) {
            positiveCount++;
        }
    }
    console.log(`Count of positive numbers: ${positiveCount}`);
}

CountPositiveNumbers();


/* 9. ATM Simulator – Allow 3 withdrawals
Start with ₹1000 balance. Ask withdrawal amount 3 times.
If enough balance → deduct
Else → print “Insufficient balance” */

function ATMSimulator() {
    let balance = 1000;
    let attempts = 3;

    for (let i = 0; i < attempts; i++) {
        let withdrawalAmount = +prompt(`Your balance is ₹${balance}. Enter withdrawal amount:`);
        if (withdrawalAmount <= balance) {
            balance -= withdrawalAmount;
            console.log(`Withdrawal successful. New balance: ₹${balance}`);
        } else {
            console.log("Insufficient balance");
        }
    }
}

ATMSimulator();