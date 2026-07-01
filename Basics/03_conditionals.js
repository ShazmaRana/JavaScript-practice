 let hour = 12;
 if(hour < 18){
//block of code executes if condition is true
console.log("Good Day");
 }else{
    //block of code executes when if condition is false
    console.log("Good Evening");
 }

 let x = 2
 let y = 3
 if(x<y){
    //executes when if conditon is true
    console.log("lesser");
 }else if(x>y){
    //executes when if condition is false
    console.log("greater");
 }else{
    //executes when  if and else if codition both are false
    console.log("x is equal to y");
 }

 //Ternary Operator
 let age = 12
 let text = (age<18) ? "Minor" : "Adult";
 //if true first value after ? will be assigned of false scnd value after : will be assigned
console.log(text);
 

 let isMember = true
 let discount = (isMember) ? 0.5 : 0;
console.log(isMember);


let day;
 //switch case 
 switch(new Date().getDay()){
    case 0:
        day = "Sunday";
        break;


    case 1:
        day="Monday";
        break;

    case 2:
         day= "Tuesday";
        break;

    case 3:
         day = "Wednesday";
        break;

     case 4:
         day = "Thursday";
        break;

    case 5:
        day = "Friday";
        break;

        case 6:
        day = "Saturday";
        break;

        default:
        day="Incorrect date input";
 }
 console.log(day)