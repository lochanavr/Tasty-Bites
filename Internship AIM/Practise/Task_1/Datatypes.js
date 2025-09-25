console.log("---------------Number-------------------------");
let x = 10;
let y = 20;
let res = x + y;
let res1 = x - y;
let res2 = x * y;
let res3 = x / y;
let res4 = x % y;

console.log(res, res1, res2, res3, res4);

let z = Infinity;
console.log(z);

const a = 40;
const b = 20;
const c = a + b;
console.log(c);
const c1 = a -b;
console.log(c1);

const c2 = a * b;
console.log(c2);

const c3 = a / b;
console.log(c3);

const c4 = a % b;
console.log(c4);

let num = 9876.09876;
console.log(num.toFixed(2));
console.log(num.toPrecision(3));
const num1= 67887;
console.log(num1.toFixed(3));
console.log(num1.toPrecision(2));


const num3 = 987;
console.log(typeof num3);

const num4 = 1/0;
console.log(num4);

const str = "Hello" + 2;
console.log(str);
console.log(typeof str);

let value;
console.log(value);
console.log(typeof value);

let number;
console.log(Number.MAX_SAFE_INTEGER);
console.log(Number.MIN_SAFE_INTEGER);


console.log("------------String---------------");
let str1 = 'Hello';
console.log(str1);
let str2 = "Lochana";
console.log(str2);

let str3= `Hello, ${str2}!`;
console.log(str3);
console.log(str3.length);
console.log(str3.charAt(7));
console.log(str3.charCodeAt(8));
console.log(str2.charCodeAt(0));
console.log(str3.codePointAt(8));
console.log(str1.concat(" ", str2));
console.log(str3.at(5));
console.log(str3[4]);
console.log(str3.slice(7));
console.log(str3.substring(7, 8));
console.log(str3.substring(2, 5));
console.log(str3.slice());
console.log(str3.slice(str3.length - 8));
console.log(str3.toLowerCase());
console.log(str3.toUpperCase());
console.log(str3.isWellFormed());
let str4 = "hello Welcome to learn js \uD800"
console.log(str4.toWellFormed());
let str5 = "                      Hello World                           ";
console.log(str5);
console.log(str5.length)
console.log(str5.trimStart(0));
console.log(str5.trim());
console.log(str5.trimEnd(8));
console.log(str5.includes("World"));
console.log(str4.includes("welcome", 8));
console.log(str2.padStart(10, "A"));
let text = "8";
console.log(text.padStart(4, "9"));
console.log(str2.padEnd(10, "a"));
console.log(str2.repeat(7).split(" | "));
console.log(str2.replace("Lochana", "0"));
console.log(str2.replaceAll("Lochana", "Alice"));
console.log(str3.split(","));


console.log("-------------Boolean-------------------------")
let x1= 10;
console.log(x1 == 10);
console.log(x1 != 10);
console.log(x1 >= 100);
console.log(x1 <= 11);

let checkAge = false;
if(checkAge) {
    console.log("Access Granted");
}

else console.log("Access denied");

console.log("-------------------Null----------------------");
//let userProfile = {name: "Lochana"};
let userProfile = null;
console.log(userProfile);

console.log("------------undefined----------------")
let name;
console.log(name);

console.log("-----------Symbol-------------");
const check = Symbol("hello");
console.log(check);
 let str8 = "Test";
 let str9 = "Test";
 console.log(str8 === str9);


 console.log("------------BigInt-------------------");
 let x5 = BigInt(12345678901234567);
 let x6 = BigInt(345678909876);
 console.log(x6);
 console.log(x5);
 console.log(typeof x5);
 console.log(typeof x6);

 let x7 = x5 + x6;
 console.log(BigInt(x7));

 console.log("-----------------Objects------------------------");
 const person = {
    name: "Lochana", 
    age: 23,
    place: "Blore",
    Designation: "Intern",
    full_detail: function(){
        return this.name+ " " + this.age + " " + this.place + " " + this.Designation;
    }
 };
 console.log(person);
 console.log(person.full_detail());
 let person1 = {detail: person.name + person.age + person.place};
 console.log(person1);

 const student = {};
 student.firstName = "Alice";
 student.lastName = "John";
 student.class = "12th";
 student.section = "A";
 console.log(student);
 console.log(student.firstName);

function student1(name, age, place){
this.name = name;
this.age = age;
this.place = place;
}

const student2 = new student1("Alice", 56, "NY");

console.log(student2);

console.log("------------Arrays----------------");
let skill = ["Java", "Python", "Javascript", "MongoDB"];
const skill1 = ["Html", "Css", "Angular", "SQl"];
console.log(skill);
console.log(skill[3]);
skill.push("Node.js");
console.log(skill);
console.log(skill.pop(2));
console.log(skill.length);
console.log(skill.toString());
console.log(skill.at(2));
console.log(skill[3]);
console.log(skill.join(" | "));
console.log(skill.pop());
console.log(skill.push("React.js"));
console.log(skill);
console.log(skill.shift());
console.log(skill);
console.log(skill.unshift("Express.js"))
console.log(skill);
console.log(skill.concat(skill1));
console.log(skill.copyWithin(3,2))
const array3 = [[1, 2], [3, 4], [5, 6]];
console.log(array3.flat());
console.log(array3);
console.log(array3.length);
console.log(array3.slice(2));
console.log(array3.splice(2, 0, [7, 8],[9, 10]));
console.log(array3)
const array4 =[3, 6, 9, 12, 15, 18, 21, 24, 27, 30];
const array5 = array4.reverse();
console.log(array5);
console.log(array4.filter(array4 => array4 % 2 == 0));
console.log(array5.reduce(myFun));
function myFun(total, sum){
    return total - sum;
}