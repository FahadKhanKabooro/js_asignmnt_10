/*
# 1. Variables (let, const, var)

## Q1


// let
// Reassign ho sakta hai
let name = "Hasan";
name = "Ali";

// const
// Reassign nahi ho sakta
const age = 21;

// var
// Old way variable declare karne ka
// Redeclare aur reassign dono ho sakta hai
var city = "Karachi";


---

## Q2


let userName = "Fahad";

console.log(userName);


---

## Q3


const age = 20;

age = 25;

// Error:
// TypeError: Assignment to constant variable.


---

## Q4


var a = 10;

var a = 20;

console.log(a);

// Output:
// 20


---

## Q5


// const array mutable hota hai
const arr = [1,2];
arr.push(3);

console.log(arr);

// String aur number immutable hote hain


---

## Q6


let name = "Hasan";
let age = 21;
let city = "Karachi";

console.log("My name is Hasan and I live in Karachi");


---

# 2. String Methods

## Q1


// toUpperCase()
// String ko CAPITAL letters mein convert karta hai

// toLowerCase()
// String ko small letters mein convert karta hai


---

## Q2


let str = "javascript";

console.log(str.slice(0,4));

// Output:
// java


---

## Q3


let fullName = "Muhammad Hasan";

let result = fullName.slice(9);

console.log(result);

// Output:
// Hasan


---

## Q4


// charAt()
let str = "Hasan";

console.log(str.charAt(0)); // H

// indexing
console.log(str[0]); // H

// Difference:
// charAt() method hai
// indexing square brackets use karti hai


---

## Q5


let userName = "hAsAn";

console.log(userName.toLowerCase());

// Output:
// hasan


---

## Q6


let paragraph = "My name is Hasan";

let words = paragraph.split(" ");

console.log(words);

// Output:
// ["My", "name", "is", "Hasan"]


---

# 3. Arrays

## Q1


// Array ek collection hota hai
// Jisme multiple values store hoti hain
```

---

## Q2


let fruits = ["Apple", "Banana", "Orange", "Mango", "Grapes"];

console.log(fruits);


---

## Q3


// push()
// Array ke end mein value add karta hai

// pop()
// Array ke end se value remove karta hai


---

## Q4


let arr = ["a","b","c"];

arr.splice(1,1,"z");

console.log(arr);

// Output:
// ["a", "z", "c"]


---

## Q5


let fruits = ["Apple", "Banana", "Orange"];

console.log(fruits[0]); // First
console.log(fruits[fruits.length - 1]); // Last


---

## Q6


let fruits = [["apple"],["banana","orange"]];

console.log(fruits[1][1]);

// Output:
// orange


---

# 4. Array Methods

## Q1


// slice()
// Original array change nahi karta

// splice()
// Original array change karta hai


---

## Q2


let arr = ["A", "B", "C"];

arr.splice(2,0,"Ali");

console.log(arr);


---

## Q3


let arr = [1,2,3,4,5];

arr.splice(1,2);

console.log(arr);

// Output:
// [1,4,5]


---

## Q4


let arr = [1,2,3,4];

console.log(arr.slice(1,3));

// Output:
// [2,3]


---

## Q5


// shift()
// First element remove karta hai

// unshift()
// Start mein element add karta hai


---

## Q6


let students = ["Ali", "Hasan", "Ahmed"];

let copy = students.slice();

console.log(copy);
```

---

# 5. Objects

## Q1


// Object data ko key-value pair mein store karta hai


---

## Q2


let student = {
  name: "Hasan",
  age: 21,
  email: "hasan@gmail.com"
};

console.log(student);


---

## Q3


// Dot notation
student.name

// Bracket notation
student["name"]


---

## Q4


let user = {
  name : "Hasan"
}

console.log(user.age);

// Output:
// undefined


---

## Q5


let user = {
  name: "Hasan"
};

user.city = "Karachi";

console.log(user);


---

## Q6

let user = {
  name: "Hasan",
  age: 21
};

console.log("My name is Hasan and my age is 21");


---

# 6. Data Types

## Q1


// Primitive data types:
// String
// Number
// Boolean
// Undefined
// Null
// BigInt
// Symbol


---

## Q2


// Reference data types:
// Object
// Array
// Function


---

## Q3


// undefined
// Variable declare hua ho lekin value assign na ho

// null
// Intentional empty value


---

## Q4


let a;

console.log(a);

// Output:
// undefined


---

## Q5


console.log(typeof []);
// object

console.log(typeof {});
// object

console.log(typeof null);
// object


---

## Q6


let isLoggedIn = true;

console.log(isLoggedIn);

isLoggedIn = !isLoggedIn;

console.log(isLoggedIn);
```

---

# 7. Conditional Statements

## Q1

// if else condition check karne ke liye use hota hai
```

---

## Q2


let num = 4;

if(num % 2 === 0){
  console.log("Even");
}else{
  console.log("Odd");
}


---

## Q3


let num = 0;

if(num > 0){
  console.log("Positive");
}else if(num < 0){
  console.log("Negative");
}else{
  console.log("Zero");
}


---

## Q4


let num = 5;

if(num > 2){
  console.log("A");
}else{
  console.log("B");
}

// Output:
// A
```

---

## Q5


let email = "admin@gmail.com";
let password = "123";

if(email === "admin@gmail.com" && password === "123"){
  console.log("Login Success");
}else{
  console.log("Invalid Email or Password");
}
```

---

## Q6


// Real world example of nested if

let age = 20;
let hasCNIC = true;

if(age >= 18){
  
  if(hasCNIC){
    console.log("You can apply");
  }else{
    console.log("CNIC required");
  }

}else{
  console.log("Under age");
}


---

# 8. Switch Statement

## Q1


// Multiple conditions check karne ke liye switch use hota hai
```

---

## Q2


let day = "Monday";

switch(day){

  case "Monday":
    console.log("Weekday");
    break;

  case "Sunday":
    console.log("Holiday");
    break;

  default:
    console.log("Invalid Day");
}


---

## Q3


let tab = "about";

switch(tab){

  case "home":
    console.log("Home Page");
    break;

  case "about":
    console.log("About Page");
    break;

  case "setting":
    console.log("Settings Page");
    break;

  default:
    console.log("Tab not found");
}


---

## Q4


let day = "Friday";

switch(day){

case "Friday":

console.log("Holiday")

break

default:

console.log("Working Day")

}

// Output:
// Holiday
```

---

## Q5


// if-else
// Complex conditions ke liye

// switch
// Multiple exact values check karne ke liye


---

## Q6


let num1 = 10;
let num2 = 5;
let operator = "+";

switch(operator){

  case "+":
    console.log(num1 + num2);
    break;

  case "-":
    console.log(num1 - num2);
    break;

  case "*":
    console.log(num1 * num2);
    break;

  case "/":
    console.log(num1 / num2);
    break;

  default:
    console.log("Invalid Operator");
}


---

# 9. Loops

## Q1


// Loop repeated code chalane ke liye use hota hai


---

## Q2


for(let i = 1; i <= 10; i++){
  console.log(i);
}


---

## Q3


for(let i = 1; i <= 20; i++){

  if(i % 2 === 0){
    console.log(i);
  }

}


---

## Q4


for(let i = 0; i < 3; i++){
  console.log(i);
}

// Output:
// 0
// 1
// 2


---

## Q5


let arr = ["Apple", "Banana", "Orange"];

for(let i = 0; i < arr.length; i++){
  console.log(arr[i]);
}


---

## Q6


// Nested loop matlab loop ke andar loop

for(let i = 1; i <= 3; i++){

  for(let j = 1; j <= 2; j++){
    console.log(i, j);
  }

}

// Real example:
// Rows aur columns print karna
```

---

# 10. Nested Arrays + Nested Loops




// Nested array matlab array ke andar array


---

## Q2


let arr = [[1,2],[3,4]]

console.log(arr[1][0])

// Output:
// 3


---

## Q3


let fruits = [
  ["Apple", "Banana"],
  ["Orange", "Mango"]
];

for(let i = 0; i < fruits.length; i++){

  for(let j = 0; j < fruits[i].length; j++){

    console.log(fruits[i][j]);

  }

}


---

## Q4


for(let i = 1; i <= 5; i++){

  for(let j = 1; j <= 10; j++){

    console.log(i + " x " + j + " = " + (i * j));

  }

}


---

## Q5


// Rows horizontal lines hoti hain
// Columns vertical lines hoti hain

// Example:
// [
//   [1,2],
//   [3,4]
// ]

// 2 rows
// 2 columns


---

## Q6


for(let i = 1; i <= 4; i++){

  let star = "";

  for(let j = 1; j <= i; j++){

    star += "*";

  }

  console.log(star);

}
*/
