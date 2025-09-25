const greet = (name) => {
    return "Hello, " + name;
};

let greeting = greet("Lochana");
console.log(greeting);

const noArgs = () => 'hello';{
    console.log(noArgs());
}

const square = x => x * x;{
    console.log(square(5));
}

const add = (a, b) =>  a + b;{
    console.log(add(2, 3));
}

const multiply = (a, b) => {
    const product = a * b;
    return product;
}
    console.log(multiply(3, 4));

    const a  = ["Hydrogen", "Helium", "Carbon", "Iron"];
    const a2 = a.map(function(s){
        return s.length;
    });

    console.log("Normal way ", a2);

    const a3 = a.map((s) => s.length);
    console.log("Using arrow", a3);


    function welcomeMessage(name){
        return("hello " + name + " Welcome to code");
    }
    let name = "User";
    console.log(welcomeMessage(name));


    const mul = function(x, y){
        return x * y;
    }

    console.log(mul(3, 4));

    function num(n, callback){
        return callback(n);
    }

    const double = (n) => n * 2;
    console.log(num(5, double));


    /*setTimeout(function(){
        console.log("Anonymous function executed!");
    }, 2000);*/

    function outerfun(a){
        function innerFun(b){
            return a + b;
        }
        return innerFun;
    }
    const addTen = outerfun(10);
    console.log(addTen(5));


    function pureAdd(a, b){
        return a + b;
    }

    console.log(pureAdd(9, 10))


    function welcome(name){
        console.log("Welcome " + name);
    }

    welcome("Lochana");

    let welcome1 = function(){
        return " Welcome to GFG";
    }

    let gfg = welcome1();

    console.log(gfg);

    let msg = (function(){
        return "Hello World";
    })();
    console.log(msg);

    function product(a, b){
        return a * b;
    }

    let result = product.call(this, 10, 20);
    console.log(result);


    let employee = {
        details: function(designation, experience){
            return this.name + " "+ this.id + designation + experience;
        }
    }

    let emp1 = {
        name: 'A',
        id: '123'
    }


    let emp2 = {
        name: 'B',
        id: '456'
    }

    let x = employee.details.call(emp2, " Manager " , "4 years");
console.log(x);
let y = employee.details.call(emp1, " Developer ", "1 years");
console.log(y);


const add1 = function(a, b){
    console.log(a + b);
}

add1(27, 3);



const product1 = function(x, y){
    console.log(x * y);
}

product1(4, 5);


let div = (a1, b1) => a1 / b1
console.log(div(30, 5));

const great = (a2, b2) => {
    if(a2 > b2)
        return "a2 is greater";
    else
        return "b2 is greater";
}
console.log(great(3,5));

function fun(a, b){
    let sum = a + b;
    return sum;
}

console.log(fun(3 , 4))


let employee1 = {
    name: "John",
    department: "IT",
   details:function(){
    return this.name +" works in this department " + this.department;
    }
};
console.log(employee1.details());