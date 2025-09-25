setTimeout(function() {
    console.log("This message will appear after 2s")
},2000);
console.log('This will appear immediately');


const fetchData = new Promise((resolve, reject)=>{
    setTimeout(() =>{
        const data = "Data Fetched successfully";
        resolve(data);
    }, 1500);
});
fetchData.then(result => {
    console.log(result);
}).catch(err =>{
    console.log(err);
});
