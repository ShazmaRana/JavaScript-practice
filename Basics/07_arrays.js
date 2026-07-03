
const cars = ["BMW" , "Haval" , "Mercedes"]
  // we can also make arrays using this below methods

  const array = new Array("BMW" , "Haval" , "Mercedes");

  // to access aray elements we do 
  let car = cars[1];
  console.log(car);

  //to change an array element we do
  cars[0] = "Tuscon";

  // converting an array to string
  let carstring = cars.toString();
  console.log(carstring);

  //arrays are objects in javascript and we can check this by using typeof operator
  console.log(typeof cars);



  const fruits = new Array("banana" , "orange" , "mango" , "watermelon" , "pomegrante");
  console.log(fruits.toString());
  
  // array methods are length() , sort()

  //looping through an array
  for(let i= 0; i<fruits.length; i++){
    console.log(fruits[i]);
  }

  //to add new elements in an array we use push() methos in javascript
  fruits.push("pomegrante");
  let text1 = fruits.toString();
  console.log(text1);

  //In JavaScript, arrays use numbered indexes.  
//In JavaScript, objects use named indexes.


//to pop or emove last element fron=m an array we use pop() method in javascript
fruits.pop();

let favfruit = fruits.at(3);
console.log(favfruit)


//The join() method also joins all array elements into a string.
 
// jacay pop() method last elemnts ko remove karta h wesay hi shift() method first element ko remove karta h and baki elemnts ko lower index par shift kardeta h
fruits.shift()

// unshift() method first index par new element add karta h or unshift kardeta h baki elemnts ko


delete fruits[2];

/*Using delete() leaves undefined holes in the array.
Use pop() or shift() instead.*/


/*Merging Arrays (Concatenating)
In programming languages, concatenation means joining strings end-to-end.

Concatenation "snow" and "ball" gives "snowball".

Concatenating arrays means joining arrays end-to-end.

JavaScript Array concat()
The concat() method creates a new array by merging (concatenating) existing arrays:*/

const schoolfriends = ["Julie", "Alice" , "Bella" , "Arora"]
const collegefriends = ["Haya" , "Aliya", "Zainab" , "Esra"]

const allfrnds = schoolfriends.concat(collegefriends)
console.log(allfrnds.toString())

// we can also concat a value using concat() method
const myfrnds = allfrnds.concat("Guzel")


// some more Array methods are : copyWithin() , splice() , slice() ,flat(), splice()  and slice()
// in splice and slice method there are two position the starting and ending position
//starting position is inclusive so it's included in array and ending position is exclusive means it is excluded from an array
// the slice method slices array into 2 parts and give's you one of them based on positions u have choosen for the sliced array
//e.g
const users = ["Tom" , "Right" , "Wilson" , "Bright" , "Shen" , "Kim"]
console.log(users.slice(1,3))
// so u will see elemnts from position 1 but pposition 3 elements will not be included so u will see an array with element on index 1 and 2 but not 3

// where as the splice method deleted the position elements based on position u give an dadds the element or value u give
users.splice(1,3 , "William")
//it start's from one counts three values deletes elemnts on them and adds "William at their place"


//Searching in Array
//There are : returns the position of the last occurrence of the specified element.
//includes() : method returns wether an Array includes an item or not
// e.g users.includes("Kim") //true will be the output


// method returns the value of the first element in an array that satisfies a provided testing function.
//e.g
//const numbers = [4, 9, 16, 25, 29];
let first = numbers.find(myFunction);

function myFunction(value, index, array) {
  return value > 18;
}
// 25 will be the 1st elements to satisfy this myFunction
//Note that the function takes 3 arguments:The item value  The item index The array itself


// to sort an array we use method sort() : this method sorst an array
//he reverse() method reverses the elements in an array:
//he toSorted() method as a safe way to sort an array without altering the original array.
// toSorted() and sort() is that the first method creates a new array, keeping the original array unchanged, while the last method alters the original array.
//Math.min.apply to find the lowest number in an array:
//You can use Math.max.apply to find the highest number in an array:

//iterations on array
const numbers = [45, 4, 9, 16, 25];
let txt = "";
numbers.forEach(myFunction);

function myFunction(value, index, array) {
  txt += value + "<br>";
}
//The map() method creates a new array by performing a function on each array element.

//The map() method does not execute the function for array elements without values.

//The map() method does not change the original array.

//This example multiplies each array value by 2:

//Example
const numbers1 = [45, 4, 9, 16, 25];
const numbers2 = numbers1.map(myFunction);

function myFunction(value, index, array) {
  return value * 2;
}
//It has become a common practice to declare arrays using const:

//An array declared with const cannot be reassigned:

//Example
//const cars = ["Saab", "Volvo", "BMW"];
//cars = ["Toyota", "Volvo", "Audi"];    // ERROR

//Elements Can be Reassigned
//You can change the elements of a constant array:

//Example
// You can create a constant array:
const cars = ["Saab", "Volvo", "BMW"];

// You can change an element:
cars[0] = "Toyota";

// You can add an element:
cars.push("Audi");

//Assigned when Declared
//JavaScript const variables must be assigned a value when they are declared:

//Meaning: An array declared with const must be initialized when it is declared.

//Using const without initializing the array is a syntax error:

//Example
//This will not work:

const cars;
cars = ["Saab", "Volvo", "BMW"];
//Arrays declared with var can be initialized at any time.

//You can even use the array before it is declared:

//Example
//This is OK:

cars = ["Saab", "Volvo", "BMW"];
var cars;

