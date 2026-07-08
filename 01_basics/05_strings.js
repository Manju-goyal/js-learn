//denote string can be in "" and ''
const name  = "manju"
const repoCount  = 50

//console.log(name + +" "+repoCount+" Value");

console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);

const gameName = new String('manju-uu-com');

console.log(gameName[0]);
console.log(gameName.__proto__);

console.log(gameName.length);
console.log(gameName.toUpperCase());

console.log(gameName.charAt(2));
console.log(gameName.indexOf('n'));


const newString = gameName.substring(0,5); 
console.log(newString);

const anotherString = gameName.slice(-8,4);
console.log(anotherString);

const newStringOne = "  manju  "

console.log(newStringOne);
console.log(newStringOne.trim());

const url = "https://manju.com/manju%20goyal"

console.log(url.replace('%20', '-'));

console.log(url.includes('mini'));

console.log(gameName.split('-'));
