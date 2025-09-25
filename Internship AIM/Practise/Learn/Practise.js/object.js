let obj = {
    name:"Lochana",
    age: 23,
    role: "intern"
};
console.log(obj);

let obj1 = new Object();
obj1.name = "Lochana",
obj1.age = 23,
obj1.role = "intern"
console.log(obj1);
console.log(obj1.name);
console.log(obj1["age"]);


let obj2 = {model: "Tesla"}
obj2.color = "black";
console.log(obj2);
//delete obj2.model;
console.log(obj2);

console.log("color" in obj2);
console.log(obj2.hasOwnProperty("model"));


let obj3 = {model:"Kia", year: 2024};
for(let key in obj3){
    console.log(key + ":" + obj3[key]);
}


let obj4 = {name: "Lochana"};
let obj5 = {age :23};


let obj6 = {...obj4, ...obj5};
console.log(obj6);
console.log(Object.keys(obj6).length);


let obj7 = {company: "xyz", year: 2022, location:"Blore"};
console.log(Object.keys(obj7).length);

let obj8 = {name : "Lochana"};
console.log(typeof obj8 === "object" && obj !== null);


let obj9 = {company: "xyz", year:2024};

let object = new Object()
object.name = "Lochana";
object.age = 23;

console.log(obj9);
console.log(object);


class car{
    constructor(brand, model){
        this.brand = brand;
        this.model = model;
    }

    showDetails(){
        console.log(`This car is a ${this.brand} ${this.model},`);
    }
}

const car1 = new car("Toyota", "Corolla");
const car2 = new car("honda", "civic");
const car3 = new car("maruthi", "creta");

car1.showDetails();
car2.showDetails();
car3.showDetails();


let myobj ={
    int_prop: 5,
    str_prop: "Lochana",

    obj_prop: new Date(),

    inner_obj:{
        int_prop :6
    }, 

    func_prop: function(){
        console.log("Welcome");
    }
};

console.log(myobj.int_prop);
console.log(myobj.str_prop);
console.log(myobj.obj_prop.toString);
console.log(myobj.inner_obj.int_prop);
myobj.func_prop();


const date = new Date();
console.log(date.toString());


function greet(){
    console.log("Hello, There");
}

let myobj1 = {
    greet: greet,

    byWhom: function(){
        console.log("Hello");
    }
}

myobj1.byWhom();
myobj1.greet();

function vehicle(name, maker, engine){
    this.name = name;
    this.maker = maker;
    this.engine = engine;
}

let cars = {name: "GT", maker: "BMW", engine:"1998cc"};
console.log(cars.name);
console.log(cars.maker);
console.log(cars.engine)


let car_name = {
    brand: "Honda",
    model: "Civic"
}
car_name.brakeTypes = "All Disc";
console.log(car_name);

console.log(car_name.brand);
console.log(car_name.model)


let vehicle_1 = {
    name: "GT",
    maker :"BMW",
    engine : "1998cc",
    start: function(){
        console.log('Start engine')
    }
};

vehicle_1.start();
vehicle_1.stop = function(){
    console.log("Apply the brake");
};
vehicle_1.stop();


const coder={
isStudying: false,
printIntroduction: function(){
    console.log(`My name is ${me.name} Am I studying ${this.isStudying}`)

}
};

const me = Object.create(coder);
me.name = "Lochana",
me.isStudying = "False"
me.printIntroduction();


const person = {
    "name": "Lochana",
    "age": 23,
    "Place": "Blore"
};

console.log(person);


let myOrder, i;

myOrder = {
    "name" : "Earbuds",
    "Cost": "799",
    "Warranty": "1 year"
};


for(a in myOrder){
    console.log(myOrder[a]);
}

i = myOrder.name;
i1 = myOrder.Cost;
console.log(i);
console.log(i1);


const jsonString ='{"name":"Java", "founded":1995}';
const jsonObject = JSON.parse(jsonString);
console.log(jsonObject.name);
console.log(jsonObject.founded);


let student = {
    name: "John",
    class: "12th",
    section: "A",

    studentDetails: function(){
        return this.name + " "+ this.class + " " + this.section;
    }
};

console.log("STUDENT " + student.studentDetails());