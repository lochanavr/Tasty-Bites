const getData = async() => {
    let data = "Hello World";
    return data;
}

getData().then(data => console.log(data));

const getData1 = async() => {
    let y = await "Hello world";
    console.log(y);
}

console.log(1);
getData();
console.log(2);
