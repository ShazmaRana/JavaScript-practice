const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");



function sayHello(){
    return "Hello!";
}

let message = sayHello();
console.log(message);


//function with parameters
function greet(name){
    return "Hello "+name+"!";

}

let greetMessage = greet("Zainab");
console.log(greetMessage);

function add(a,b){
    return a+b;
}
let sum = add(5,10);
console.log("The sum is: "+sum);


// async function askQuestion(){

//     const rl = readline.createInterface({
//     input , output
//     })

//     const answer = await rl.question("What is your favorite Hobby? ");

//     console.log("Thank you for answering! your favorite hobby is: "+answer);

//     rl.close();

// }

// askQuestion();




let x = findMax(5, 11 , 100 , 233, 400 , -2, 45, 300, 600)

function findMax(){

let max = -Infinity;
for(let i=0 ; i< arguments.length; i++){
    if(arguments[i] > max){
        max = arguments[i];
    }
}
return max;
}

console.log("\nThe maximum number is: "+x);

let y = sumAll(20, 30 , 45, 89 , 99);
 
  
function sumAll(){
  let sum = 0;

for(let i = 0 ; i< arguments.length ; i++){
    sum += arguments[i];
}
return sum;
}

console.log("\nThe sum of all numbers is: "+y)


//function expression 
//A function expression is a function stored in a variable.

const addimplicit = (a,b) =>  a + b;

//Arrow functions in JavaScript
//arrow functions allow a shorter syntax for function expressions.
//we can skip the function keyword, and the curly brackets.
const multiply = (a,b) => a * b;


//an arrow function is always written as a function expression
const addexplicit = (a,b) => {return a + b;}

//it's up to us wether we use curly braces or not in arrow functions
//You can remove the word function, the curly brackets and the return keyword.
//yani hum curly braces, function keyword or return keyword kuch b apni marzi say remove karskty hain
const mul = (a,b) => a * b;


//with arrow
const helloimplicit =() => "Hello World;"

//without arrow
const helloexplicit = () => {return "Hello World!";}


//Arrow functions return value by default
//above we can see examples of arrow functions with parameter and with no parameter

const divide = (a,b)=> {return  a / b; }


/*1. Implicit return (no braces)
const myFunction = (x, y) => x * y;

Equivalent to:

this is expilicit return(with braces and return statment obvious)
const myFunction = (x, y) => {
    return x * y;
};*/

//arrow function with one parameter
//and if a function has only one parameter, we can skip the parantheses around the parameter.
// just like this: const square = x => x * x;   this is also a correct syntax
//const hello = val => "Hello " + val;
const square = (x) => x * x;
const greetimplicit = (name) => "Hello "+name+ "!";


/*If there are no parameters, parentheses are required.

With Arrow Function:
const hello = () => "Hello World!";*/



// *------------------- Arrow Functions & this Keyword ---------*
//Arrow function and this keyword
//Arrow functions do not have their own this. They capture the this value of the enclosing context.
//In other words, the value of this inside an arrow function remains the same throught the life of the function and is bound to the context in which the function was created.

//for e.g here the context is person object, so the value of this will always refer to the person object, no matter where the function is called from.
const person ={ 
    name: "John",
    greet: function(){
        return "Hello, " + this.name;
    }
}


console.log(person.greet());
