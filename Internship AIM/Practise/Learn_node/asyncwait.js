const { read } = require('fs');

const fs = require('fs').promises;

async function readFile(){
   try{
    const[data1, data2] = await Promise.all([
        fs.readFile("file1.txt", 'utf8'),
        fs.readFile("file2.txt", 'utf8')
    ]);
    console.log(data1);
    console.log(data2);
   }catch(err){
    console.error('Error reading files:', err);
   }
}
readFile();
