const fs = require("fs");
fs.readFile('file2.txt', 'utf8', (err, data) => {
    if(err) {
        return console.error(err);
    }
     console.error('File2 content:',data)
})