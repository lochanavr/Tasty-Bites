const fs = require("fs").promises;

fs.readFile('file2.txt', 'utf8')
    .then(data => {
        console.log('file1 content:', data);
        return fs.readFile("file1.txt", 'utf8')
    })
.then(data2 => 
    console.log('file2 content:', data2))
    .catch(console.error);