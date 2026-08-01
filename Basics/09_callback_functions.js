
// A javascript is a function passed as an argument to another function, which is then executed(or "called back") at a later point in time
// to complete a specific task

// so a call-back function is a function passed as an argument into another function.
// A callback function is intended to be executed later. later is typically when a specific event occurs or an asynchronous operation completes.

// ** The name "callback" stems from the idea that the outer function will "call you back" later when it has finished its task

//Types of call-backs

// ** Asynchronous callbacks
// Asynchronous callbacks are executed at a later time, allowing the main program to continue running without waiting.
// this is essential fro preventing the application from freezing during long-running task like network requests.

// **Synchronous callbacks
// Synchronous callbacks are executed immediately within the outer function, blocking other operations until completion.
// Array methods like map(), filter() and forEach() use synchronous callbacks.

//Asynchronous Operations
//Windows functions like setTimeout() use callbacks to execute code after a specified delay.

//Example
setTimeout(myFunction, 3000);

function myFunction() {
console.log("Hello after 3 seconds!!")

}


// ,any built-in array methods like map() , filter() and forEach() accept callback functions to define the actions performed
// on each element.

//eg below forEach() method calls a function(a callback function) once for each array element.
const numbers = [45, 33, 23 , 25 , 50];
let text = "";
numbers.forEach(myFunction);

function myFunction(value){
    text += value + " "; 
}


// map() method creates a new array by performing a function on each array element.
const numbers2 = numbers.map(doublefunction);


function doublefunction(value){
    return value * 2;
}

