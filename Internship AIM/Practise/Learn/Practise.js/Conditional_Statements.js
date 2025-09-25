let age = 12;
if(age >= 20){
    console.log("Adult");
}


function checkEligibility(age){
    if(age >= 18){
        return "Eligible to Vote"
    }else{
        return "Not Eligible to Vote"
    }
}

console.log(checkEligibility(12));
console.log(checkEligibility(18));
console.log(checkEligibility(20));


let num = -1;{
    if(num > 0){
       console.log("Positive")
    }else if(num < 0){
        console.log("Negative");
    }else{
       console.log("Zero");
    }
}