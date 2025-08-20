

// // if (true) {
// //   var x = 10;
// //   let y = 20;
// // }
// // console.log(x); // 10



// let a = 10;
// let b = a;
// b = 20;
// console.log(a); // 10 (a didn't change — value was copied)


// //part 2
// let name = "John";
// let age = 30;
// let person = null;
// let city;
// let isActive = true;
// let id=Symbol("id");
// let bigNumber = 1234567890123456789012345678901234567890n;


// let person1={
//     name: "John",
//     age: 30
// }


// let x= 10;
// let y= 25;

// const add = (a, b) => {
//     return a + b;
// }

// const subtract = (a, b) => {
//     return a - b;
// }
// const multiply = (a, b) => {
//     return a * b;
// }
// const divide = (a, b) => {
//     if (b === 0) {
//         throw new Error("Cannot divide by zero");
//     }
//     return a / b;
// }

// const modulus = (a, b) => {
//     return a % b;
// }


// const power = (a, b) => {
//     return a ** b;
// }

// const squareRoot = (a) => {
//     if (a < 0) {
//         throw new Error("Cannot calculate square root of a negative number");
//     }
//     return Math.sqrt(a);
// }

// //outputs 
// console.log("Addition:", add(x, y)); // 35
// console.log("Subtraction:", subtract(x, y)); // -15
// console.log("Multiplication:", multiply(x, y)); // 250
// console.log("Division:", divide(x, y)); // 0.4
// console.log("Modulus:", modulus(x, y)); // 10
// console.log("Power:", power(x, y)); // 1000000000000000000000000000000
// console.log("Square Root:", squareRoot(x)); // 3.1622776601683795


// //operators 
// console.log(5 == "5"); // true (loose equality, type coercion)
// console.log(5 === "5"); // false (strict equality, no type coercion)
// console.log(5 != "5"); // false (loose inequality, type coercion)
// console.log(5 !== "5"); // true (strict inequality, no type coercion)
// console.log(5 < 10); // true
// console.log(5 > 10); // false
// console.log(5 <= 10); // true
// console.log(5 >= 10); // false
// console.log(5 && 10); // 10 (logical AND, returns the second operand if both are truthy)
// console.log(5 || 10); // 5 (logical OR, returns the first truthy operand)
// console.log(!5); // false (logical NOT, negates the truthiness of 5)


// // even odd numbers
// const EvenOdd = (a)=>{
//     var result = a%2? "Odd" : "Even";
//     return result;
// }

// console.log(EvenOdd(10)); // Even
// console.log(EvenOdd(15)); // Odd


// //example
// console.log(4 + "5"); // "45" (string concatenation due to type coercion)
// console.log(4 * "5"); // 20 (string is coerced to number for multiplication)
// console.log(4 + 5 + "6"); // "96" (addition first, then concatenation)
// console.log(4 + 5 + 6); // 15 (all numbers, so addition)
// console.log("4"-2); // 2 (string is coerced to number for subtraction)




// // Example of type coercion
let num = "5";
let str = "10";
let result = num * str; // "510" (number is coerced to string)  
console.log(result); // "510"
// // Example of types 
// let d=null; // null type
// console.log(typeof d); // "object" (null is considered an object in JavaScript)




// //conditional statements
// if (num > 10) {
//     console.log("Greater than 10");
// } else {
//     console.log("Less than or equal to 10");
// }

// switch (a) {
//     case "1":
//         console.log("a is a string '1'");
//         break;
//     default:
//         console.log("a is not a string '1'");
// }


// //loops

// for (let i = 0; i < 5; i++) {
//     console.log("Iteration:", i);
// }

// let j = 0;
// let i = 0;
// while (i < 3) {
//   console.log(i, "is less than 3");
//   ++i;
// }
// do {
//     console.log("Iteration:", j);
//     j++;
// }while (j < 10);




// const greet = () => "Hello";
// console.log(greet());



// //closure
// function init() {
//     let age=20;

//     function displayname() {
//         console.log("Age:"+age);   
//     }
//     age=2;
//     return displayname;
// }


// c=init();
// c();



// //one more closue
// function outer() {
//   let count = 0;

//   return function inner() {
//     count++;
//     console.log(count);
//   };
// }

// const counter = outer(); // outer runs once
// counter(); // 1
// counter(); // 2



// //dissicult one closure
// function multiplier(factor) {
//   return function(num) {
//     return num * factor;
//   };
// }

// const double = multiplier(5);
// console.log(double(5)); // ?





//          Array Methods
const numbers = [1, 2, 3, 4, 5]
//                                 1. For Each        apply function to evry elemeny
// numbers.forEach(n=>console.log(n++))


//                  2. Map                return a new array after applying fucntion
// console.log(numbers.map(num=>num*2))

//           3. filter                Creates a new array with only elements that pass a condition. 
// console.log(numbers.filter(num=>num%2===0))

// //                              4. find()  return a 1st key values pair related to finding key
// const users = [
//     { id: 1, name: "Ali" },
//     { id: 2, name: "Zara" },
// //     { id: 3, name: "Zara" }
// // ];
// // console.log(users.find(u => u.name === "Zara")) // { id: 2, name: "Zara" }



// // 5.  sort()
// // const new1 =[3,2,1,4];
// // console.log(new1.sort());


// // 6.  length and include 

// // const new1 =[3,2,1,4];
// // console.log(new1.length);   //   and length tells the total numbers  of elements
// // console.log(new1.includes(1));  //  includes return true or false check the value present in the array or not           


// // 7. .reduce() Condenses an array to a single value and return it.
// // const nums = [1, 2, 3, 4];
// // console.log(nums.reduce((n, num) => n + num)) // 10




// // Objects and destructuring
// //                     const person = {
// //     name: "John",
// //     age: 30,
// //     city: "New York"
// // };

// // const { name, age, city } = person;
// // console.log(name); // "John"
// // console.log(age);  // 30
// // console.log(city); // "New York"
// // // You can also rename variables during destructuring
// // const { name: firstName, age: years } = person;
// // console.log(firstName); // "John"
// // console.log(years);     // 30
// // // You can also destructure nested objects
// // const user = {
// //     id: 1,
// //     profile: {
// //         name: "Alice",
// //         age: 25
// //     }
// // };
// // const { profile: { name: userName, age: userAge } } = user;
// // console.log(userName); // "Alice"
// // console.log(userAge);  // 25
// // // You can also destructure arrays
// // const numbersArray = [1, 2, 3];
// // const [first, second, third] = numbersArray;
// // console.log(first);  // 1
// // console.log(second); // 2
// // console.log(third);  // 3
// // // You can also use destructuring with function parameters
// // function displayUser({ name, age }) {
// //     console.log(`Name: ${name}, Age: ${age}`);
// // }
// // displayUser({ name: "Bob", age: 40 }); // "Name: Bob, Age: 40"
// // // You can also use destructuring with default values
// // const settings = {
// //     theme: "dark",
// //     language: "en"
// // };
// // const { theme, language, fontSize = 16 } = settings;
// // console.log(theme);      // "dark"
// // console.log(language);   // "en"
// // console.log(fontSize);   // 16




// // object and destructuring

// // JavaScript objects are the backbone of data in both JS and React — used for props, state, configuration, API responses, and more.

// // And destructuring is the clean, modern way to extract data from them — used everywhere in React.



// const friends = {
//     fname: "Ali",
//     age: 20,
//     isfriend: true
// }



// //accessing values from objects


// // using dot natoation

// console.log(friends.fname)


// //using bracket

// console.log(friends["fname"])



// //update values

// friends.fname = "Abdullah";   // Dot method
// friends["fname"] = "Abdullah";  // bracket method
// console.log(friends.fname);




// // Nested Objects  


// const post = {
//     title: "React Basics",
//     author: {
//         name: "Zara",
//         id: 101
//     }
// };



// console.log(post["author"].name)



// //instead of writing like these

// // let newname= post.author.name;

// // console.log("newname:  "+newname);

// // use destructuring 

// const {author:newname} = post;
// console.log("newname:"+newname.name);


// //Destructuring Function Parameters

// function greet({name}) {
//     console.log("Hello "+ name);
// }

// const person={
//     name:"abc",
//     id:4,
// }

// greet(person)



// // in react 

// // function Button({ label, onClick }) {
// //   return <button onClick={onClick}>{label}</button>;
// // }



// // Destructuring Arrays

// const elements=[1,2,3,4];
// const [element1,element2]=elements;



// console.log("both"+element1,element2)


// // you can also skipped the items

// const [,,,element4]=elements;

// console.log("4th one : "+ element4)


// // in react 

// // const [count, setCount] = useState(0);
// // count = value, setCount = function to update




// // callbacks

//     for (var i = 0; i < 3; i++) {
//       setTimeout(function() {
//         console.log(i); // This will log 3, 3, 3
//       }, 100);
//     }

//     // because var is golbal or function scoped

//     for (let i = 0; i < 3; i++) {
//       setTimeout(function() {
//         console.log(i); // This will log 0,1,2
//       }, 100);
//     }

  // let is block scoped


//      spread and rest operators


//     These two powerful features use the same ... syntax, but their meaning depends on context.

// They're heavily used in React:

// Spread: passing props, cloning objects

// Rest: collecting props, handling arguments


// ✅ 1. Spread Operator (...)
// 📌 Use it to spread (expand) arrays or objects.

// //in arrays
// const arr1=[1,2];
// const expand=[...arr1,3,4];
// console.log("Expanded array: "+ expand);
// // in objects
// const user = { name: "Zara" };
// const extended = { ...user, age: 25 };
// console.log(extended); // { name: "Zara", age: 25 }

// in react

// const props = { id: 1, name: "Ali" };
// <Component {...props} />;


// ✅ 2. Rest Operator (...)
// 📌 Collect multiple values into one array or object.

//in functions 
// function reducer(...nums) {
//     return nums.reduce((a,b)=>a+b,0)
// }

// console.log(reducer(4,4,4,4))

// // in destructuring 
// const { a, ...rest } = { a: 1, b: 2, c: 3 };
// console.log(rest); // { b: 2, c: 3 }



// callback functions 


    function greetonce(name){
        console.log("Name:"+ name)

    }

    function user(callback)
    {
        let name="Zohaib"
        callback(name);
    }

    user(greetonce)


//     ✅ 2. Higher-Order Functions
// A higher-order function (HOF) is a function that either:

// Takes one or more functions as arguments, 
// OR
// Returns a function


// Examples: .map(), .filter(), .reduce() — all are HOFs.

// const numbers = [1, 2, 3];

// const doubled = numbers.map(num => num * 2);
// console.log(doubled); // [2, 4, 6]


                                                            // 🔁 Real React Use Case

                                                            // <button onClick={() => handleClick("clicked!")}>Click</button>


//     🚀 Day 13 — Promises & Async/Await
// This is crucial for React developers, especially when working with:

// APIs (like fetch)

// Data fetching in useEffect

// Asynchronous flows


// ✅ 1. What is a Promise?
// A Promise is a placeholder for a value that may arrive now, later, or never.



async function test() {
  return "✅ Success";
}
console.log(test());

