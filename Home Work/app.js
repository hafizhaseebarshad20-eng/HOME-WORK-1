 Q1

var num1 = prompt("Enter first number");
var num2 = prompt("Enter second number");
var operator = prompt("Enter operator (+,-,*,/)");

if (operator == "+") {
    operator = num1 + num2;
}
else if (operator == "-") { 
    operator = num1 - num2;
}
else if (operator == "*") {
    operator =num1 * num2;
}
else if (operator == "/") {
    operator = num1 / num2;
}
else {
    alert("Invalid operator");
}
alert("Result: " + operator);

 Q2

var checknumberoddoreven = prompt("Enter a number");
if (checknumberoddoreven % 2 == 0) {
    alert("The number is even.");
}
else {
    alert("The number is odd.");
}

Q3

var age = prompt("Enter your age");
if (age >= 18) {
    document.write("You are eligible to vote.");
}
else {
    document.write("You are not eligible to vote.");
}

Q4

var numbers = [10, 20, 30, 40, 50];
var sum = 0;
for (var i = 0; i < numbers.length; i++) {
    sum += numbers[i];
}
document.write("Total Sum of array elements: " + sum + "<br>");

Q5

var checkingforpalindrome = prompt("check it is palindrome ")
if (checkingforpalindrome == checkingforpalindrome.split("").reverse().join("")) {
    document.write("It is a palindrome.");
}
else {
    document.write("It is not a palindrome.");
}

Q6

function returnLargernumber(){
    var num1 = prompt("Enter first number");
    var num2 = prompt("Enter second number");
    var num3 = prompt("Enter third number");

    if ( num1 >= num2 && num1 >= num3) {
        alert("The largest number is: " + num1);
    } else if (num2 >= num3) {
        alert("The largest number is: " + num2);
    } else {
        alert("The largest number is: " + num3);
    }
}
returnLargernumber();

Q7

for (var i = 2; i <= 20; i++){
    document.write(i++ + "<br>");
} 

Q8

var num =prompt("Enter a number:");
var factorial = 1;

for (let i = 1; i <= num; i++) {
    factorial *= i;
}

document.write("Factorial of " + num + " is: " + factorial + "<br>").toFixed(1);

Q9

var array =["1" ,"2","3","4","5"]

document.write(array.push("6")) + "<br>";
document.write(array.pop()) + "<br>";
document.write(array.shift()) + "<br>";
document.write(array.unshift("0")) + "<br>";
document.write(array.slice(1, 4)) + "<br>"; 
document.write(array.splice(2, 1, "10")) + "<br>";

Q10

var pas = prompt("Enter a password");

if (pas.length < 8) {
    alert("WEAK PASSWORD");
}
else {
    alert("STRONG PASSWORD");
}
