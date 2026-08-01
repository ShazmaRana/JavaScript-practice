// ***** JAVASCRIPT ASYNC PROGRAMMING ****** //

// Javascript runs one task at a time
//while one task is running, no other Javascript code can run. if a task takes a long time, the browswer cannot respond to user action
//until the task finishes.

// Asynchronous programming solves this problem by allowing long-running operations to complete on the background while Javascript
// continues running code


// what does Aync mean: The word asyns means not at the same time,
//Instead of waiting for one task to finish before starting the next, Javascript can continue running code while waiting for an operation
// to complete.
//When the operation finishes, JavaScript continues by running code that handles the result.


//Now let us undreatnd what is Synchronous Javascript First?
// Synchronous Javascript: Javascript executes code one line at a time.
//By default, JavaScript executes statments one after another.
//Each statment must finish before the next statment can begin.

//e.g 
let x = 5
let y = x * 2
// this code will be executed line by line

//why Async Programming?
//some operations take time to complete

//e.g
//dowmloading data
//reading files
//waiting for events
//waiting for user inputs.
//waiting for a timer.

//example:
// Timer : Runs After a specified number of milliseconds
// Events run : when triggered by an event.
//Netwrok requestes: run when the data arrives.

// if Javascript waited for these tasks, the page would freeze.

//A frozen page is a broken page.
//to stay responsive, Javascript can use Async Programming.
//Asynchronous flow refers to how javascript allows certain operations to run in the background and let their results be handled
// when they are ready.


//some common asynchronous function in js
// Timer : requestTimeout()
// Network Request : fetch()
// User Interaction : clickEvents
//Animation : requestAnimationFrame()

// Ways to Handle Async Results
// JavaScript has several ways to handle asynchronous results.

// Callbacks
// Promises
// Async functions and await

//serTimeOut() method
// The set Timeout() method schdeules a function to run a delay in milliseconds.
// it is an async operation used to delay code execution without freezing the browser.

//Waiting for a Timeout
//When using the setTimeout() method, you can specify a function to be executed on time-out:

//e.g
setTimeout(myFunction , 3000);
function myFunction(){
console.log("Hello After 3 Seconds")
}
setTimeout(() => {
    myFunction()
}, 3000);
// Rule of thumb
// Use setTimeout(myFunction, 3000) when you simply want to execute an existing function later.
// Use setTimeout(() => { ... }, 3000) when you need to pass arguments, run multiple statements, or perform some extra logic before or after calling a function.

//In the example above, myFunction is passed to setTimeout() as an argument.

// 3000 is the number of milliseconds before myFunction will be called.

// When you pass a function as an argument, remember not to use parenthesis.

// Right: setTimeout(myFunction, 3000);

// Wrong: setTimeout(myFunction(), 3000);

// since we have already studied javascript call backs
// now is time to deiffrentitae between synchronous call backs and asynchronous callbacks

// A callback is a function passed as an argument to another function.

// The receiving function decides when to use (call) the callback.

// A callback can be called immediately, later, once, or many times.

//e.g of call back

function greet(name , callback){
   return callback("Hello "+ name)
}

function display(message){
    console.log("Wlecome to my codespace")
}

greet("Rana" , display)


// //Synchronous Callbacks
// Most callbacks execute immediately.

// These are called synchronous callbacks because they run before the current function returns.
//just like the above one is a synchronous callback bcz it executes immediately
// Calculate Function
function calculate(x, y, operation) {
  return operation(x, y);
}

// Add Function
function add(a, b) {
  return a + b;
}

// Call calculate() with add as callback
let result = calculate(5, 3, add);

// *** Asynchronous Callbacks ***//
// Callbacks are commonly used with asynchronous APIs.
// In these cases, the callback runs after the asynchronous opeeration has completed.
// The callback is noy what makes the operation asynchronous.
// The asynchronous API decides when to call the callback.
// we also use setTimeoout() and setInterval() methods when an event occurs let's say a button click or when after some time or 
//later in time we want response and don't want response immediately

// e.g
setTimeout(function() {myDisplayer("Fincished")} , 3000);

// In the example above:
// myDisplayer is a callback function passed as an argument to setTimeout().
// 3000 is the number of milliseconds before myDisplayer will be called.
// The browser waits three seconds before calling the callback.
// The delay is created by setTimeout(), not by the callback itself.

// Note
// When you pass a function as an argument, remember not to use parenthesis.
// Right: setTimeout(myFunction, 3000)
// Wrong: setTimeout(myFunction(), 3000)

// Note
// Promises and async/await were introduced to make asynchronous code easier to read and maintain.

// **** JavaScript Promises ****//
//" I Promise a result "
// A promise represents the completion or failure of an asynchronous operation.

// A promise can be in one of 3 exclusive states 

//1. pending --> operation started (not finished)
//2. rejected --> operation failed.
//3.fullfilled --> operation completed

// JavaScript Promises
// A Promise represents the eventual result of an asynchronous operation.

// It acts as a placeholder for a value that is not available yet.

// Instead of waiting for the operation to finish, JavaScript continues running other code.

// When the operation completes, the Promise is either fulfilled with a value or rejected with an error.

// Why Promises?
// Callbacks work well for simple asynchronous tasks.

// However, when several asynchronous operations depend on each other, callbacks can become deeply nested.

// Promises provide a cleaner and more readable way to organize asynchronous code.

// Example
// step1(function(result1) {
//   step2(result1, function(result2) {
//     step3(result2, function(result3) {
//       display(result3);
//     });
//   });
// });
// The style above is often called callback hell.

// Promises let you write the same logic in a cleaner way.

// Same Flow with Promises
// Example
// step1()
//   .then(step2)
//   .then(step3)
//   .then(display);
// Each then() waits for the previous Promise to finish.

// The code is flatter and easier to read.

// Every Promise is always in one of three states.

// State	Description
// Pending	The operation is still running.
// Fulfilled	The operation completed successfully.
// Rejected	The operation failed.

// The then() Method
// The then() method runs when a Promise is fulfilled.

// Example
// fetch("demo.txt")
// .then(function(response) {
//   return response.text();
// })
// .then(function(text) {
//   document.getElementById("demo").innerHTML = text;
// });

// The first then() receives the fetch response.

// The second then() receives the text returned by the first.

// The catch() Method
// If a Promise is rejected, catch() handles the error.

// Example
// fetch("missing.txt")
// .then(function(response) {
//   return response.text();
// })
// .catch(function(error) {
//   console.log(error);
// });
// The finally() Method
// The finally() method runs whether the Promise succeeds or fails.

// Example
// fetch("demo.txt")
// .then(...)
// .catch(...)
// .finally(function() {
//   console.log("Finished");
// });

// Creating a Promise
// Most of the time you will use Promises returned by JavaScript APIs.

// You can also create your own Promise.

// let myPromise = new Promise( resolve , reject) {

//   //Code that takes some time

//   resolve(value)
//   reject(value)

// });

// The promise constructor takes a function with two parameters.

// Parameter	Description
// resolve	function to run if finishes successfully
// reject	function to run if finishes with an error
// Example
const myPromise = new Promise(function(resolve, reject) {

// Code that may take some time

  let success = true;
  if (success) {
    resolve("Done");
  } else {
    reject("Failed");
  }

});

//Promise Object Properties:
// A Javascript object can be:
// 1. Pending.
// 2. Fullfilled.
// 3. Rejected.


// The promise object supports two properties:
// 1 state , 2. result
// while the promise object is ("pending") working, the result is undefined.
// when a promise object is "fullfilled" , the result is value.
// when a prmose object is "rejected" , the result is an error object.

//mypromise.state                              mypromise.result
//"pending"                                      undefined
//"fullfilled"                                     result
//"rejected"                                       an error object



// Where to Put catch
// You can handle errors at the end of the chain.

// A single catch() can catch errors from any step above.

// Example
step1()
.then(function(value) {
  return step2(value);
})
.then(function(value) {
  return step3(value);
})
.catch(function(error) {
  console.log(error);
});
// This is one reason promises are easier than many nested callbacks.

// Common Beginner Mistakes
// Forgetting to return a promise breaks the chain.

// Example
step1()
.then(function(value) {
  step2(value);
})
.then(function(value) {
  console.log(value);
});
// The second then() runs too early.

// It runs because nothing was returned from the first then().

// If you start an async step in then(), return it.

// Promises and Real JavaScript
// Many web APIs return promises.

// fetch() is a common example.

// Example
fetch("data.json")
.then(function(response) {
  return response.json();
})
.then(function(data) {
  console.log(data);
})
.catch(function(error) {
  console.log(error);
});
// This is promise-based async programming.
    