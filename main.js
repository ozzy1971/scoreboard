
// let saveEl = document.getElementById('save-el');

// let countEl = document.getElementById('count-el');
// let count = 0;

// function increment() {
//   count += 1;
//   countEl.textContent = count;
// }

// function save() {
//   let countStr = count + " - ";
//   saveEl.textContent += countStr;
//   countEl.textContent = 0;
//   count = 0;
// }

// console.log("Let's count people on the subway!");


// let name = "Linda";
// let greeting = "Hi there ";

// function greetLinda() {
//   console.log(greeting + ", " + name + "!");
// }

// greetLinda()


// let myPoints = 3;
// function add3Points() {
//   myPoints += 3;
// }
// function remove1Point() {
//   myPoints -= 1;
// }
// add3Points();
// add3Points();
// add3Points();
// remove1Point();
// remove1Point();
// console.log(myPoints);

// console.log('2' + 2);
// console.log(11 + 7);
// console.log('may points: ' + 3 + 9);
// console.log('11' + '14');

// let errorParagraph = document.getElementById('error');
// console.log(errorParagraph);

// function purchase() {
//   console.log("button clicked");
//   errorParagraph.textContent = "Something went wrong, please try again";

// }

// let num1 = 8;
// let num2 = 2;
// document.getElementById('num1-el').textContent = num1;
// document.getElementById('num2-el').textContent = num2;

// let sumEl = document.getElementById('sum-el');

// function add() {
//   let result = num1 + num2;
//   sumEl.textContent = "Sum: " + result;
// }

// function subtract() {
//   let result = num1 - num2;
//   sumEl.textContent = "Sum: " + result;
// }

// function divide() {
//   let result = num1 / num2;
//   sumEl.textContent = "Sum: " + result;
// }

// function multiply() {
//   let result = num1 * num2;
//   sumEl.textContent = "Sum: " + result;
// }

let scoreHomeEl = document.getElementById('score-home-el');
let scoreGuestEl = document.getElementById('score-guest-el');
let freethrowEl = document.getElementById('freethrow-el');
let midrangeEl = document.getElementById('midrange-el');
let longthreeEl = document.getElementById('longthree-el');

let countHome = 0;
let countGuest = 0;
//Home Score Counter
function freethrowHome() {
  countHome += 1;
  scoreHomeEl.textContent = countHome;
}
function midrangeHome() {
  countHome += 2;
  scoreHomeEl.textContent = countHome;
}
function longthreeHome() {
  countHome += 3;
  scoreHomeEl.textContent = countHome;
}

// Guest Score Counter

function freethrowGuest() {
  countGuest += 1;
  scoreGuestEl.textContent = countGuest;
}
function midrangeGuest() {
  countGuest += 2;
  scoreGuestEl.textContent = countGuest;
}
function longthreeGuest() {
  countGuest += 3;
  scoreGuestEl.textContent = countGuest;
}