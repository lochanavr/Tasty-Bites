const fs = require("fs");

fs.writeFileSync('file1.txt', 'hello');
fs.appendFileSync("file1.txt", '/n World!');
console.log(fs.readFileSync('file1.txt', 'utf8'));
//fs.unlinkSync('file1.txt');


const path = require('path');
console.log(path.join(__dirname, "Folder", 'file2.txt'));
console.log(path.resolve('file2.txt'));

