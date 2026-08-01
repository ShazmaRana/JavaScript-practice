// use the keyword class to create a class.

// and alwaya add a method constructor()

// e.g 
class ClassName{
    constructor(){}
}


//
class Car{
    constructor(name , year){
        this.name = name
        this.year = year
    }
}
// a Javascript class is not an object , but it's a template for Javascript Objects.

//Using a class
//when u have a class, you can use the class to create objects.
const CarH = new Car("Haval H6" , 2026)
const CarG = new Car("GWGN" , 2026)

//The example above uses the Car class to create two Car objects.

// ** THE CONSTRUCTOR METHOD ** //
// the constructor method is a special method:

//it has to have the exact name "constructor"
//it is executed automatically when a new object is created.
//it is used to initialize object properties.

//if u donot define a constructor method , javascript will add an empty constructor method by default.

//Class Methods
//Class methods are created with the same syntax as object methods.

//Use the keyword class to create a class.

//Always add a constructor() method.

//Then add any number of methods.

//Syntax
/*class ClassName {
  constructor() {  }
  method_1() { }
  method_2() {  }
  method_3() { }
}*/

// now we are going to create a new class of Car and inside it we will add a method to check the age of car
class Car1{
    constructor(name , year){
        this.name = name
        this.year = year
    }

    age(){
        const date = new Date()
        return date.getFullYear() - this.year;
    }
}

const myCar = new Car1("Haval H6" , 2023)
let carage = myCar.age()
console.log("Your car age is: "+carage)



// **** CLASS INHERITANCE ***//
// to create a class inheritance, use the extends keyword

class Car2{
    constructor(brand){
        this.carname = brand
    }

    present(){
        return 'I have a '+this.carname
    }
}


class Model extends Car2{
    constructor(brand , mod){
        super(brand)
        this.model = mod
    }


    show(){
        return this.present() + ', it is a '+this.model
    }
}

let car3 = new Model("Ford" , "Mustang")
console.log( car3.show())

//The super() method refers to the parent class.

//By calling the super() method in the constructor method, we call the parent's constructor method and gets access to the parent's properties and methods.

//Inheritance is useful for code reusability: reuse properties and methods of an existing class when you create a new class.


//JavaScript Static Methods
//Static class methods are defined on the class itself.

//You cannot call a static method on an object, only on an object class.

//Example
class Car4 {
  constructor(name) {
    this.name = name;
  }
  static hello() {
    return "Hello!!" + this.name;
  }
}

const myCar4 = new Car4("Ford");
//console.log(myCar4.hello()) // this will give an error bcs u cant call static methods on car objects

console.log(Car4.hello()) // this will not give an error bcz we call static methods directly on classes and not on objects
