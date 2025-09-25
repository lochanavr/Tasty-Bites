let s = 'this is a multiline str';
console.log(s);


let d = new String("abc");
console.log(d);

let s1 = "gfg";
let s2 = `Welcome to ${s1}`;
console.log(s2);

let str = "Lochana";
let len = str.length;
console.log(len);

let str1 = "Gowda";
let concat = str.concat(str1);
let res = str1 + str;
console.log(res);
console.log(concat);

let str3 = "\'GFG\' is a learning portal";
let str4 = "\"GFG\" is a learning portal";
let str5 = "\\GFG\\ is a learning portal";

console.log(str3);
console.log(str4);
console.log(str5);


let str6 = "GFG is a \
learning portal";

console.log(str6);

let str7 = " Javascript  Java Tutorial";
let str8 = str7.substring(0, 11);
console.log(str8);

let str9 = str7.toLowerCase();
console.log(str9);
let str10 = str7.toUpperCase();
console.log(str10);

let find = str7.indexOf("Java");
console.log(find);


let str11 = "Learn HTML at GfG and HTML is useful   ";
let str12 = str11.replace(/HTML/g, 'Javascript');
console.log(str12);
let str13 = str11.trim();
console.log(str13);
let str14 = str11.charAt(8);
console.log(str14);

let name = "Lochana";
let surname = new String("Lochana");
let surname1 = "Lochana";
console.log(name == surname);
console.log(name === surname);
console.log(name.localeCompare(surname));
console.log(name == surname1);
console.log(name === surname1);
console.log(name.localeCompare(surname1));
