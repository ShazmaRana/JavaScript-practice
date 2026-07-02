
//Objects: objects are variables that can store both values and functions
// properties: Javascript objects are collection of peroperties, properties can be changes , added and deleted.
// methods: methods are functions that can be performed on objects.
 
//Object this: the this keyword refers to an object, it is used to access the object that is calling a method.


//object example syntax

const car = {
    name: "Haval H6",
    model: "2025",
    color: "Black",
    start: function(){
        return `${this.name} is starting...`;
    }
}

console.log(car.start());

// we can aslo specify object properties separately like this
const person = {};
person.name = "Julie";
person.age = 18;
person.eyecolor = "blue";


//oject method and how to access them
const person1 = {
    firstname: "Bella",
    age: 22,
    lastname: "Brown",
    eyecolor: "green",
    fullname: function(){
        return `${this.firstname} ${this.lastname}`;
    }
}

let fullnamedef = person1.fullname();
console.log(fullnamedef);


//now to add a javascript default method which is .toUpperCase() to fullname we can do like this
let fullnameUpper = person1.fullname().toUpperCase();
console.log(fullnameUpper);


// methods to display object properties
let text = person1.firstname+ " has "+person1.eyecolor+ "eyes";
console.log(text);

//2 using a For in Loop
console.log("\nUsing for in loop");
let display = "";
for(let key in person1){
  console.log(key+ ":" + person1[key]);
}
console.log(display);

//using object.values()
console.log("\nUsing Object.values() method");
const myarray = Object.values(person1);
console.log(myarray.toString());


//using Object.entries() method
console.log("\nUsing Object.entries() method");
const fruits = {Bananas: 300 , Oranges: 200 , Watermelon: 150};
let display3="";
for(let [fruit, price] of Object.entries(fruits)){
display3 += fruit+ ": "+ price+ " ";
}

console.log(display3);


//using Json.stringify() method
console.log("\nUsing JSON.stringify() method");
const myJson = JSON.stringify(person1);
console.log(myJson);



//Object constructors: Sometimes we need to create many objects of the same type.
//To create an object type we use an object constructor function

function Person(firstname , lastname , age , eyecolor){
    this.firstname = firstname;
    this.lastname = lastname;
    this.age = age;
    this.eyecolor = eyecolor;

}

const Friend = new Person("Julie" , "White" , 19 , "brown");
const cousin = new Person("Haya" , "Fatima" , 20, "blue");
const sister = new Person("Sara" , "Kainat" , 21 , "grey");


//we can aslo add functions to objects constructors() same as we did above in objects

function Person5(firstname , lastname , age , eyecolor){
    this.firstname = firstname;
    this.lastname = lastname;
    this.age = age;
    this.eyecolor = eyecolor;

}

Person5.changeName = function(newname){
    this.firstname = newname;
}

const aunt = new Person5("Aneela" , "Zillayhuma" , 30 , "Hazal")

aunt.changeName("Fariha")


const json = JSON.stringify(aunt)
console.log(json)

