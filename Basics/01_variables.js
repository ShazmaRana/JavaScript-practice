const accountID = 144553
let accountEmail = "ishaalrana85@gmail.com"
var accountPassword = "12345"
accountCity = "Hyderabad" // this is also a variable but it is not a good practice to declare a variable without var, let or const keyword. 


console.log(accountID)
// accountID = 2 not allowed bcs const cannot chnage it's value

/*Prefer not to use var because of issue in block scope and functional scope*/ 
accountEmail = "shazma@gmail.com"
accountPassword = "222"
accountCity = "Karachi"


console.table([accountEmail , accountPassword , accountCity])