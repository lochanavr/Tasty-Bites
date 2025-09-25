let array = [1, 2, 3];
console.log(array);
console.log(array.length - 1);


let array2 = new Array(1, 2, 4, 5, 6);
console.log(array2);
console.log(array2[0]);
console.log(array2[7]);


let array3 = ["Java", "Python", "Javacript"];
let first = array3[0];
let last = array3[array3.length - 1];

console.log(array3);
console.log(first);
console.log(last);

array3[1] = "Node.js";
console.log(array3[1]);
console.log(array3);

array3.push("Next.js");
console.log(array3);
array3.unshift("React");
console.log(array3);

array3.pop(array3[0]);
console.log(array3);

array3.shift(array3[0])
console.log(array3);

array3.splice(0, 3);
console.log(array3);

console.log(array3.length);
console.log(array2.length);


array3.length = 8;
console.log(array3);

array2.length = 3;
console.log(array2);


let array4 = ["React", "Node","Api","Server"];

for(let i=0; i<array4.length;i++){
    console.log(array4[i]);
}

array4.forEach(function skill(tech){
    console.log(tech);
});

let concateArray = array4.concat(array2);
console.log(concateArray);
console.log(array4.toString());

console.log(typeof array4);
console.log(typeof array2);


const courses = ["Mongodb", "Express.js", "Node.js"];
console.log(Array.isArray(courses));
console.log(courses instanceof Array); 

let Text = "";
for(let i=0;i<5;i++){
    Text +=  "The number is " + i + "\n ";
}

console.log(Text);
    

   
let words = "";
   let i =0;
   while (i < 10) {
    words += "The word is " + i + "\n";
    i++;
   
}

 console.log(words); 

do{
     words += "The word is " + i + "\n";
    i++;
}while(i < 10)

    console.log(words);


    let a = [];
    console.log(a);

    let b = [18, 20, 30];
    console.log(b);

    let fruit = ["Apple", "Mango", "Orange"];
    fruit.forEach(function myfun(fruits){
        console.log(fruits);
    });

    let vegetable = ["Carrot", "Beans"];

    let concateArray1 = fruit.concat(vegetable);

    console.log(concateArray1);

    console.log(fruit.toString());


    const course = ["html", "Javascript", "CSS"];
    console.log(Array.isArray(course));
    console.log(course instanceof Array);

    console.log(fruit.length);
    console.log(fruit.toString());
    console.log(fruit.join('|'))


    let emp = {
        emp_name: "John",
        designation: "Developer",
        salary: 56789
    }

    console.log(delete emp.salary);
    console.log(emp)

    let concate = fruit.concat(vegetable, course)
    console.log(concate);

let n = [1, 2, 3, 4, 5, 6,7, 8, 9, 10]

    n.splice(0, 1);
    console.log(n);
    n.splice(2, 0 , 3 , 4 , 5 , 6)
    console.log(n);

    course.splice(1, 3);
    console.log(course)


    const result = n. slice(0,6)
    console.log(result);
    

    const l = [10, 12, 14, 16, 18, 20];
    let res = l.some((val) => val>4);
        console.log(res);


        let num = [4, 9, 16, 25, 36];
        let sub = num.map(geeks);
        
        function geeks(){
            return num.map(Math.sqrt);
        }
console.log(sub);


let m1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let m2 = m1.filter((str) => str>1);
console.log(m2);
let m3 = m1.reduce(geeks);

function geek(tot, num){
    return tot - num;
}

console.log("Reduce" ,m3);

console.log(m1.reverse());


const items = [1, 2, 29];
const copy = [];


items.forEach(function(item){
copy.push(item + item);
});

console.log(copy);


let skill = ["java", "Python", "SQL"];
console.log(skill.includes("Java"));
console.log(skill.includes("Python"));
console.log(skill.includes("java"));


