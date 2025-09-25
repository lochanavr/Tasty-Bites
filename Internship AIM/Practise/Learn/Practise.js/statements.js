let age = 17;
if(age >= 18){
console.log("Congratulation, You are eligible to vote");
}else{
    console.log("Your are not eligible to vote");
}

let num = 20;

if( num >= 0){
    if(num % 2 == 0){
        console.log("The number is divisible by 2");
    }else if(num % 3 == 0){
        console.log("The number is divisible by 3");
    }
}else{
    console.log("The number is negative");
}

let day = 0;
let dayName;

switch(day){
    case 1: 
    dayName = "Monday";
    break;
    case 2:
    dayName = "Tuesday";
    break;
    case 3:
    dayName = "Wednesday";
    break;
    case 4:
        dayName = "Thrusday";
        break;
        case 5: 
        dayName = "Friday";
        break;
        case 6: 
        dayName = "Saturday";
        break;
        case 7:
            dayName = "Sunday";
            break;
        default: 
        dayName = "Invalid";
}

console.log(dayName);


for(let i=0;i<6;i++){
    if(i == 7) break;
    console.log(i);
}


for(let i=0;i<7;i++){
   if( i % 2== 0) continue;
    console.log(i);
}


function add(x, y){
    return x + y;
}


const res = add(5, 7);
console.log(res);


function checkE(number){
    if(number %2 != 0){
        return false;
    }
}