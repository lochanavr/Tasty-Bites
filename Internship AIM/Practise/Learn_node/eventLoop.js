console.log("Start");

setTimeout(() =>{
    console.log('Timeout'),2
});

setImmediate(() =>{
    console.log('Immediate')});

process.nextTick(() => {
    console.log("Next Tick")});

    console.log("End");

