// variables
// Declaring Variables
// 1. let Keyword
// let VariableName= Value;

let country = 'Zambia'; //statement
let country = 'Kenya'
let COUNTRY = 'USA'

// 2. const keywords
// const variableName = value;
const pi = 3.14152;

console.log(COUNTRY);
console.log(pi)

// Data Types
/*
primitive (basic)

String - text
Number - Whole/Decimal
Boolean - true/false
Null- empty value
Underfined - declared variable, but not assugned a value

Non-primitive (complex)
Array - list of items
objects - properties

*/

let isStudent = false; //boolean
let studentRecord = null;
let studentMarks;

let student = ['Alice', 'Mary', 'Mark'. 'Peter']

let car = {
    make: "Toyota",
    model: "Land Cruiser", 
    yearofManufacture: "2025",
    engineSize: "2400cc",
    tireSize: "20inches"
}

console.log(isStudent)
console.log(studentRecord)
console.log(studentMarks)
console.log(student)
console.log(student[0])
console.log(car)
console.log(car.yearofManufacture)

const Zambia = {
    name: "Zambia",
    capital: "Lusaka",
    popualtion: 22043192,
    currency: "Kwacha and Ngwee (ZMW)"
    officialLanguage: ["English", "Nyanja"]
    provinces: 10,
    motto: "One Zambia,One Nation",
    independeceYear: 1964,
    callingCode: "+260"
};

console.log(Zambia);

//operators - symbols that => action to perform

//assignment operator =
// arithmetic operators - mathematical operations
console.log(10+20) // addittion
console.log(10-9) //subtraction
console.log(10*20) //multiplication
console.log(10/8) //division
console.log(10%8) //modulus

//comparison - compre values
// !=, !==, <, >, <=, >=, ==, ===
console.log(5 != "5") ///false
console.log(5 !== "5") ///true
console.log(5 == "5") ///true
console.log(5 === "5") ///false
console.log(5 < 10) ///true
console.log(5 <= 10) ///true
console.log(5 > 10) ///false
console.log(5 >= 10) ///false

//functions

//1. functions declaration (default)
/*

function functionName(){
   statements....
}

*/

function check(){
    console.log("How are you my friend...?")
}

check();

// 2. function expression - store a function s a value to a variable.

/**
 let variableName = function(){
      statements...
 }
 */

 let reply = function(){ console.log("...I be common person?") }

 reply();

 //3. rrow function

 /*

 let vriableName = () => {
    statement...
    }
    
    */

    let answer = () => console.log("...how do you do my friend...???")

    answer();

    //parameters (input) and return(output)
    /*

    function functionName(parameters, parameters, parameters){
        parameters
        return value;
    }

    */


    let divide =(numberOne. numberTwo) => { return numberOne/numberTwo; }

    console.log(divide(50, 33));

    //function to caclulate area of a triangle
    function triangleArea(base, height) {
        return 0.5 *base *height;
    }

    //scope
    //1. Global - anywhere
    //2. Local - constrained to  blocl/function

    const PI = 3.4152; //global variable

    function circumference(radius){
        return 2 * PI * radius;
    }
 
 function test(){
    let message = "I am a local variable"
    console.log(message);
 }

 console.log(PI);

 //DOM -Document Object Model
 //getElementById() - id attribute.

 let change = function(){
    //select the elements
    let intro = document.getElementById('intro')
    let body = document.getElementById('body')
    let paragraph = document.getElementById('paragraph')

    //manipulate - change
    body.style.backgroundColor = "lightblue"
    body.style.margin = "50px"
    intro.textContent = "Introduction to Javascript Concepts"
    intro.style.textDecoration = "underline"
    paragraph.textComtent = "Javascript is fun to use!"
    paragraph.style.color = "red"

    //add
    let newText = document.createElement("h3")
    newText.textContent ="This marks the End of our class on Introduction to Javascript!"
    newText.style.color = "lightgreen"
    newText.style.fontSize = "50px"
    document.body.appendChild(newText)
    
 }

 