let num = 178;
let num1 = 18.99;
let str = "Lochana";
let str1 = 'Gowda';
console.log(num);
console.log(num1);
console.log(str);
console.log(str1);

function myfunction(){
    let greet = "Hello world";
    console.log("Global variable: " + num + " "+ str1);
    console.log("Local variable: " , greet);
}

myfunction();


let x, y , result;
x = 10;
y = 20;
result = x + y;
res = y - x;
res1 = x * y;
res2 = y / x;
res3 = x % y;

console.log("Subtraction:", res);
console.log("product:", res1);
console.log("Divide:", res2);
console.log("Addition:" ,result);
console.log("Remainder: " ,res3);

var n = 100;
console.log(n);

var n = 20;
console.log(n);

let m = 19;
console.log(m);

let m1= 188;
console.log(m1);

function check(){
    let m = 89;
    console.log(m)
}
check();

const k = 'Block scoped'
console.log(k)

function checkConst(){
    const k = 'Block scoped';
    console.log(k);
}
checkConst();


let fruit = ["Apple", "Mango", "Orange"];
console.log(fruit);


const person = {
    name: "Lochana",
    age: 23,
    place: "Blore"
}

    console.log(person);

    console.log(null === undefined);
    console.log(6 < 8 < 9);

    //console.log([] === []);

    console.log("10" < "20");
//console.log(true =1)
console.log(true == 1);
console.log(true === 1)
    console.log(false === 1)
    console.log(false == 1)
    //console.log(false = 1 )
console.log(1 === 1);
console.log(Infinity < 1000);

function learn(){
    string = 'Learn js'
}
learn();
console.log("Learn: ", string);


let petName = 'Rocky';
myfunctions();
function myfunctions(){
    fruits = 'apple';
    console.log(typeof petName + "-" + petName);
}

console.log(typeof fruits + "-" + fruits);
console.log(u);
var u = 100;
console.log(i);
var i = 90;


let n1 = 100;
n1 +=  10;
console.log("Add:",n1);
n1 -= 10;
console.log("Sub:",n1)
n1 *= 10;
console.log("Mul:",n1);
n1 /= 20;
console.log("Div:", n1);


console.log(10 > 5);
console.log(10 === '10')