

function greeting(name){
    return `Hello, ${name}!`;
}
console.log(greeting("Lochana"));


sayHello();

function sayHello(){
    console.log("Hello, Good Morning");
}


let person = {
    name: "Lochana",
    sayName:function(){
        console.log(this.name);
    }
};

person.sayName();


function add(a, b){
    return a + b
}

console.log(add(3, 4));

const subtraction = function(a, b){
    return a - b;
}

console.log(subtraction(8, 4));

function greet(name = "Guest") {
  console.log(`Hello, ${name}`);
}

greet(); 
greet("Lochana");
      

function square(num){
    return num * num;
}


let result = square(4)
console.log(result);


function age(){
    let x = 10;
    console.log(x);
}

age();


function sayHello() {
    return 'hello';
}

function fun(fn){
    console.log(fn());
}

fun(sayHello);