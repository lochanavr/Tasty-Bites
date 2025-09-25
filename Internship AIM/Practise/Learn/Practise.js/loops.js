const person = {fname: "Lochana", lname:"R", age:23};
let text = " ";
for(let x in person){
    text += person[x] + " ";
}

console.log(text);


const cars = ["BMW", "Volvo", "Mini"];

let txt = " ";
for(let x of cars){
    txt += x + "\n";
}

console.log(txt);


for(let i= 0;i<=4;i++){
    console.log("Count:"+ i);
}


let i =10;
while(i < 18){
    console.log("Number: "+ i);
   i++;
}


/*let i1 =0;
do{
    console.log("Iteration: ",  i1 );
    i++;
}while( i1 < 3);*/


let num = 0;
do {
    console.log("Iteration:", num);
    num++;
} while (num < 10);

let num1 = 10;
for(let i=1; i<=10; i++){
    console.log(num1 + " * " + i + " = " + num1 * i)
}


let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9,10];
for(let i =0; i<arr.length;i++){
    console.log(arr[i]);
}


let b = 10;
for(;b<=10;b++){
    console.log("The value of b "+b);
    break;
}


const subjects = ["Maths", "Science", "Physics"];
let i1 = 0;
let len = subjects.length;
let str = "";
for(;i1<len;){
    str += subjects[i1];
    i1++;
}

console.log(str);

const car1 = {
    name: "kia",
    model: "Corolla",
    year: 2015
};

for(let key in car1){
    console.log(`${key}: ${car1[key]}`);
}
const car = {
    make: "Toyota",
    model: "Corolla",
    year: 2020
};

for (let key in car) {
    console.log(`${key}: ${car[key]}`);
}


const str1 = "Hello";
for(const char of str1 ){
    console.log(char);
}


    const a = [1, 2,3 , 4, 5, 6,];
    for(const item of a){
        console.log(item);
    }
 console.log('----')

    /*let test = 1;
    do{
        console.log(test);
       // test++;
    }while(test < 4)

        while(test < 4){
            console.log(test);
        }*/

/*let test = 1;
do {
    console.log(test);
} while(test<2)

while(test<2){
    console.log(test);
}*/

function test1(){
    let n = 42;
    debugger;
    console.log(n);
}

test1();


try{
console.log("Hello");
}catch(err){
console.log(err);
}