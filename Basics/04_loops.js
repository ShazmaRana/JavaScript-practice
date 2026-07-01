
///for loop

console.log("For Loop")
for(i=0 ; i<5 ;i++){
    console.log(i);
}


console.log("");
//while loop
console.log("While loop")
let j = 0;
while(j < 10){
     text = "The number is: "+j;
    console.log(text);
    j++;
}


console.log("");
//do-while loop
console.log("Do_While loop")
let k=5;
do{
    k--;
    console.log("The no is: "+k);
}while(k>0);



console.log("\nloop for cars array");

let cars =["BMW" , "Fortuner", "Ferrari" , "Audi" , "GWGN"];
for(i=0 ; i<cars.length; i++){
    text = "The car is: "+ cars[i];
    console.log(text);
}