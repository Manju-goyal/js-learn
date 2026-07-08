// primitive

// 7 types : String , Number,Boolean , null, BigInt 

const score = 100
const scoreValue = 100.3

const isLoggedIn = false;
const outsideTemp = null; 
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123');

//console.log(id == anotherId);

const bigNumber = 343466756452n



//Reference (Non Primitive)

//Array, Objects , Functions
//Arrays
const heroes = ["shaktiman" ,"nagraj", "doga"]
// Objects // key : value Pair 
let myObj = {
    name: "hitesh",
    age: 22,
}


// Function 

const myfunction = function(){
  console.log("Hello World!");
}

console.log(typeof myObj);


// +++++++++++++++++++++++++

// Stack (Primitive), Heap(Non-Primitive) 

let myYoutubename = "hiteshchoudharydotcom"

let anothername = myYoutubename
anothername = "chaiaurcode"
console.log(myYoutubename);
console.log(anothername);
// ye userOne heap mein jayega 
let userOne = {
  email : "user@google.com",
  upi : "user@ybl"
}

let userTwo = userOne

userTwo.email = "hitesh@google.com"

console.log(userOne.email);
console.log(userTwo.email);
