const add = 4 + 8;
const sub = 9 - 2;
const mul = 6 * 8;
const div = 100 / 4;
console.log(add, sub, mul, div);


let  n = 10;
n += 5;
console.log(n);
n *= 10;
console.log(n);


console.log(10 > 8);
console.log(6 > 2);
console.log(2 > 3);
console.log(3 >= 4)


let a = 20
let b = 30

console.log(a && b);
console.log(a || b);


const age = 7;
const status = age >= 18 ? "Adult": "Minor";
console.log(status);


let n1, n2;
const res = (n1 = 1, n2 = 2, n1 + n2 );
console.log(res);

let x = 7;
console.log(x);
x++;
console.log(x);
++x;
console.log(x);


const obj = {length: 10};
console.log(obj);


let str1 = "hello" + " " + "World";
console.log(str1);
console.log()



let m1 = 70;
let m2 = 10;
console.log(m1);

console.log(m2 += m1);
console.log(m2 -= m1);
console.log(m1 * 10 + m2 * 20);


let leftshift = 5;
console.log(leftshift <<=2);

let bitwiseXor = 5;
console.log(bitwiseXor >>= 2);

let x1 = 5;
let y = '10';

console.log(x1 == 5);
console.log(y == 5);
console.log(x1 == y);
console.log(x1 != y);
console.log(x1 != x);
console.log(x1 === y);
console.log(x1 === x);

let x3 = (1, 2, 3);
console.log(x3);


let a1 = 1, b1 = 2, c = 3;
let res1 = (a++, b++, c++);
 console.log(res1);
 console.log(a, b, c);

 function fun1(){
    console.log('one');
    return 'one';
 }

  function fun2(){
    console.log('Two');
    return 'two';
 }


 let x2 = (fun1(), fun2());
 console.log(x2);


 let s = "12";
 console.log(s);

 let language = ["Kannada", "English", "Hindi"];
 console.log(0 in language);
  console.log(1 in language);
 console.log(2 in language);
 console.log(3 in language);
 console.log(language instanceof Array);
console.log(language instanceof Object);


let str = "Java";
let str3 = "Python";

str = str + str3;
console.log(str);
console.log(str == str3);

