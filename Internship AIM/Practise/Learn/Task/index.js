
console.log("--------------if else using function--------------------")
function evenAndOdd(num){
    if(num % 2 == 0){
      console.log("Even")
    }else {
        console.log("Odd");
    }
}

evenAndOdd(11);
evenAndOdd(12);

console.log("------------if else using ternary operator----------------------")

let num = 19;
console.log((num % 2 == 0 ? "Even" : "Odd"))

console.log("------------if else using early return----------------------")

function evenAndOdd(num){
    if(num % 2 == 0) return console.log("Even");
    console.log("Odd");
}

evenAndOdd(40);
evenAndOdd(0);
evenAndOdd(19);

console.log("--------------if else using bitwise --------------------")

function evenAndOdd(num){
    console.log((num & 1) === 0 ? "Even" : "Odd");
}

evenAndOdd(78);
evenAndOdd(29);

console.log("---------if else using function------------------------")

function eligibleToVote(age){
    if(age >= 18){
        console.log("Eligible to Vote");
    }else{
        console.log("Not Eligible to Vote")
    }
}

eligibleToVote(10);
eligibleToVote(18);
eligibleToVote(20);

console.log("--------if else using ternary operator--------------------------")

let age = 9;
console.log(age >= 18 ? "Eligible to Vote": "Not Eligible to Vote")

console.log("---------if else using guard clause-------------------------")

function eligibleToVote(age){
    if(age <= 18) return console.log("Eligible to Vote")
        console.log("Not Eligible to vote");
}
eligibleToVote(18);
eligibleToVote(19);
eligibleToVote(17);

console.log("-----------Nested if using function-----------------------")

function positiveAndNegative(number){
    if(number < 0){
        console.log("Negative");
    }else if(number > 0){
        console.log("Positive");
    }else{
        console.log("Zero")
    }
}

positiveAndNegative(10);
positiveAndNegative(-1);
positiveAndNegative(0);

console.log("------------Nested if using ternary operator----------------------")

const positiveAndNegative1 = num =>{
    console.log(num === 0 ? "Zero" : num > 0 ? "Positive" : "Negative");
}

positiveAndNegative1(10);
positiveAndNegative1(-1);
positiveAndNegative1(0);
console.log("------------Nested if using Switch cases----------------------")

function checkNumber(number){
switch(true){
    case number > 0:
    console.log("Positive");
    break;
    case number < 0:
    console.log("Negative");
    break;
    default:
        console.log("Zero")
}
}

checkNumber(80);
checkNumber(0);
checkNumber(-1);

console.log("---------Nested if using function-------------------------")

function gradeMarks(marks){
    if(marks >= 90){
        console.log("Grade A")
    }else if(marks >= 75){
        console.log("Grade B")
    }else if(marks >= 50){
        console.log("Grade C")
    }else{
        console.log("Fail");
    }
}

gradeMarks(10);
gradeMarks(9);
gradeMarks(8);
gradeMarks(75);
gradeMarks(69);
gradeMarks(65);
gradeMarks(40);
gradeMarks(0);

console.log("----------Nested using switch cases----------------------")
function gradeMarks(marks){
    switch(true){
        case marks >= 90:
            console.log("Grade A");
            break;
            case marks >= 75:
                console.log("Grade B");
                break;
                case marks >= 50:
                    console.log("Grade C");
                    break;
                    default: console.log("Fail");
    }
}

gradeMarks(100);
gradeMarks(90);
gradeMarks(91);
gradeMarks(89);
gradeMarks(76);
gradeMarks(75);
gradeMarks(60);
gradeMarks(55);
gradeMarks(50);
gradeMarks(45);
gradeMarks(30);

console.log("-------------nested if using object-------------------")

function gradeMarks(marks){
    const ranges = [
        {min: 90, grade:" A"},
        {min: 75, grade:" B"},
        {min:50, grade: " C"}
    ];
    const match = ranges.find(r =>marks >= r.min);
    console.log(match ? `Grade${match.grade}`: "Fail");
}

gradeMarks(0);
gradeMarks(90);
gradeMarks(91);
gradeMarks(89);
gradeMarks(76);
gradeMarks(75);
gradeMarks(60);
gradeMarks(55);
gradeMarks(50);
gradeMarks(45);
gradeMarks(30);

console.log("----------Map function ------------------------")
let array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let square = array.map(x => x * x);
console.log(square);

const square1 = array.map(x => x ** 3);
console.log(square1);

console.log("---------map function (let)-------------------------")

let names = ["lochana", "John", "alice", "mike", "george"];
let name = names.map(names =>names.charAt(0).toUpperCase()+names.slice(1));
console.log(name);

const name1 = ["lochana", "John", "alice", "mike", "george"];
const name2 = name1.map(name1 =>name1[0].toUpperCase()+name1.slice(1));
console.log(name2);


console.log("----------------------------------")

let users = [
    {name:"Alice", age:20},
    {name:"John", age:26},
    {name:"George", age:17},
    {name:"Mike", age:18}
];

let userName = users.map(users => users.name);
console.log(userName);

console.log("----------------------------------")

const user = [
    {name: "Alice", age:20},
    {name:"Bob", age:27},
    {name:"Mike", age:10},
    {name: "George", age: 29}
];
const getName = user.map(user => user.name);
console.log(getName);

console.log("----------------------------------")

let updatedUsers = users.map(users => ({ ...users, isAdult: users.age >= 18 }));
console.log(updatedUsers);

console.log("----------------------------------")

const updatedUsers1 = user.map(user => ({...user, isAdult:user.age >= 18}))
console.log(updatedUsers1);


console.log("----------------------------------")

let number = [10, 20, 30, 40, 50, 60, 70];
number.forEach(number => console.log(number));
let sum =0;
number.forEach(number => sum += number);
console.log(sum);

console.log("----------------------------------")

let products = [
  { name: "Laptop", price: 50000 },
  { name: "Phone", price: 20000 },
  { name: "Tablet", price: 30000 }
];
products.forEach(products => console.log(products.name + " - " + products.price))
let totalPrice = 0;
products.forEach(products =>totalPrice += products.price);
console.log(totalPrice);

console.log("----------------------------------")

let numbers = [3, 6, 9, 12, 15, 18, 21, 24];
let evenNumbers = numbers.filter(number => number % 2==0);
console.log(evenNumbers);

let students = [
  {name: "Alice", marks: 40},
  {name: "Bob", marks: 65},
  {name: "Charlie", marks: 85}
];
let marks = students.filter(student =>student.marks > 50);
console.log(marks);

console.log("----------------------------------")

let array1 = [4, 8, 12, 16, 20, 24, 28, 32, 36, 40];
let array2 = [3, 6, 9, 12, 15, 18, 21, 24, 27, 30 ]
let array3 = [...array1, ...array2];
console.log(array3);

console.log("----------------------------------")