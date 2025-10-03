// let input = document.getElementById("inputBox");
// let buttons = document.querySelectorAll("button");

// let String = "";
// let arr = Array.from(buttons);
// arr.forEach((button) => {
//   button.addEventListener("click", (e) => {
//     if (e.target.innerHTML == "=") {
//       String = eval(String);
//       input.value = String;
//     } else if (e.target.innerHTML == "AC") {
//       String = "";
//       input.value = String;
//     } else if (e.target.innerHTML == "DEL") {
//       String = String.substring(0, String.length - 1);
//       input.value = String;
//     } else {
//       String += e.target.innerHTML;
//       input.value = String;
//     }
//   });
// });

// let input = document.getElementById("inptBox");
// let buttons = document.querySelectorAll("button");

// let string = "";
// let arr = Array.from(buttons);
// arr.forEach((button) => {
//   button.addEventListener("click", (e) => {
//     if (e.target.innerHTML == "=") {
//       string = eval(string);
//       input.value = string;
//     } else if (e.target.innerHTML == "AC") {
//       string = "";
//       input.value = string;
//     } else if (e.target.innerHTML == "DEL") {
//       string = string.substring(0, string.length - 1);
//       input.value = string;
//     } else {
//       string += e.target.innerHTML;
//       input.value = string;
//     }
//   });
// });

let input = document.querySelector("input");
let buttons = document.querySelectorAll("button");

let string = "";
let arr = Array.from(buttons);

arr.forEach((button) => {
  button.addEventListener("click", (e) => {
    if (e.target.innerHTML == "=") {
      // Evaluates the string as a mathematical expression
      string = eval(string);
      input.value = string;
    } else if (e.target.innerHTML == "AC") {
      string = "";
      input.value = string;
    } else if (e.target.innerHTML == "DEL") {
      // Removes the last character from the string
      string = string.substring(0, string.length - 1);
      input.value = string;
    } else {
      // Adds the button's value to the string
      string += e.target.innerHTML;
      input.value = string;
    }
  });
});
