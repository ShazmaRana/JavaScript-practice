
//A JavaScript Map is an object that can store collections of key-value pairs, 
// similar to a dictionary in other programming languages.


//Map Characteristics
//Key Types
//Map keys can be any type (strings, numbers, objects, etc).

//Insertion Order
//The Map remembers the original insertion order of the keys.

//Size
//The number of items in a Map is easily retrieved using the size property.

// Create a new Map and add elements with Map.set()

// Create an empty Map

const fruits = new Map()
fruits.set("apples", 200)
fruits.set("Watermelon" , 150)
fruits.set("Strawberry" , 300)

//Pass an Array to the new Map() constructor:
const vegetables = new Map([
    ["Brinjal", 100],
        ["Ladyfinger",50],
        ["Potato",100],
        ["Cucumber",30],
        ["Lettuce",150]

])

//You can add elements to a Map with the set() method:

//Example
fruits.set("mangos", 100);


//The set() method can also be used to change existing Map values:
fruits.set("muskmelon", 200);


//the get() method get's the value of a key in map
fruits.get("Watermelon") // returns 150

// maps are objects
console.log(typeof fruits);

// some map methods are 
// .set() sets values / add values to map , .get() gets value of a key in map , 
//map.size() returns size of a map
console.log(fruits.size())


//map.delete() removes an elemnt from a map e.g
vegetables.delete("Brinjal")

//map.clear() removes all elements from a map
vegetables.clear

//map.has() method returns true if an map has an element
console.log(fruits.has("Watermelon"))  // returns true
//we can also use the forEach() loop to iterate through a map

let text = " "
fruits.forEach( function(key , value){
   text +=key +" "+value; 
})


// we can also get key and values using for loop on map
let text1 =""
for(const x in fruits.keys()){
    test1 += x;
}

//same goes for values
let text2 =""
for(const x in fruits.values()){
    test2 += x;
}


