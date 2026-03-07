//1. Declare three variables using var,let,and const

var name = "Henrietta";
let age = 50;
const country = "Nigeria";

console.log(name);
console.log(age);
console.log(country);


// 2.create two variables num1 and num2 using let,assign values 10 and 5,then print their sum 

let num1 = 10;
let num2 = 5;

let sum = num1 + num2;
console.log("The sum is : ",sum);


// 3.Declare a variable called message using const
const message = "I love javascript";
console.log(message);


//  4.create variables for different data types and print their types 
const string = "I am going to school";
let number = 27;
let boolean = true;
const IsVerified = false;
let menu = null;

console.log(typeof string);
console.log(typeof number);
console.log(typeof boolean);
console.log(typeof IsVerified);
console.log(typeof null);


//5. Write a javascript program that checks the data type of the following valeus

console.log(typeof "I am going to school");
console.log(typeof 27);
console.log(typeof true);
console.log(typeof IsVerified);
console.log(typeof null);


// 6.write a program that calculates the sum,difference,product,and quotient of two numbers (20 and 4).
let a = 25;
let c = 5;

console.log("sum;",a + c);
console.log("Difference;",a - c,);
console.log("product;", a * c);
console.log("Quotient;",a / c);


// 7.Arithmetic operation on X
let x = 10;

console.log (x + 5);
console.log (x - 3);
console.log (x * 2);
console.log (x / 4);


// 8.Use Assignment operators 
let score = 50;

score += 10;
console.log(score);

score -= 5;
console.log(score);

score *= 2;
console.log(score);

score /= 5;
console.log(score);


// 9.Difference between operators
// =  assigns a value to a variable
// += Adds a value and assigns the result 
// -= subtracts a value and  assigns the result


// 10.Write a program that compares the number 10 and 20 using:
// >
// <
// ==
// ===

console.log(10 > 20);
console.log(10 < 20);
console.log(10 == 20);
console.log(10 === 20);


// 11.predict the results of the comparison
console.log(5 == "5"); 
// == compares value only
// true
console.log(5 === "5");
// === compares value and type
// false
console.log(10 != "8");
// true

// 12.create two variables 
let myage = 25;
let hasID = true;

console.log(age >= 20 && hasID);

// 13.Examples of logical operators

console.log(true && false);
console.log(true || false);
console.log(!true);

// 14.create a greeting string 
let greeting = "Hello Henrietta"
console.log(greeting);

// 15.use template literals to print the sentence 
let Name = "paul";
let age1 = 25;

console.log('My Name is ${Name} and i am ${age1} years old.');


// 16.Find the lenght of the string
const text = "javascript";
console.log(text.length);

// 17.convert string to lowercase and uppercase
const language = "javaScript"
console.log(language.toLowerCase());
console.log(language.toUpperCase());


// 18.Remove extra spaces using trim
const word = "  coding   "
console.log(word.trim());


// 19.use split to convert the sentence into an array

const sentence = "javascript is powerful";
const words = sentence.split(" ");
console.log(words);


// 20.join the split word
const sentences = "javascript is powerful";
const wordss = sentence.split(" ");
const joined = wordss.join(" ");
console.log(joined);










