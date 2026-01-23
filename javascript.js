let firstNumber;
let secondNumber;
let operator;

const btns = document.querySelectorAll("button");
btns.forEach((btn) => {
  if (btn.className === "clear") {
    btn.addEventListener("mouseenter", (e) => e.target.style.backgroundColor = "#ff5e54");
    btn.addEventListener("mouseleave", (e) => e.target.style.backgroundColor = "#ff3b30");

    btn.addEventListener("click", (e) => { });
  }

  if (btn.className === "number") {
    btn.addEventListener("mouseenter", (e) => e.target.style.backgroundColor = "#777");
    btn.addEventListener("mouseleave", (e) => e.target.style.backgroundColor = "#555");

    btn.addEventListener("click", (e) => { });
  }

  if (btn.className === "operator") {
    btn.addEventListener("mouseenter", (e) => e.target.style.backgroundColor = "#ffaa33");
    btn.addEventListener("mouseleave", (e) => e.target.style.backgroundColor = "#ff9500");

    btn.addEventListener("click", (e) => { });
  }
  
  if (btn.className === "equals") {
    btn.addEventListener("mouseenter", (e) => e.target.style.backgroundColor = "#5de073");
    btn.addEventListener("mouseleave", (e) => e.target.style.backgroundColor = "#4cd964");

    btn.addEventListener("click", (e) => { });
  }
});

function clean() {
  firstNumber = null;
  secondNumber = null;
  operator = null;
}

function add() {
  return firstNumber + secondNumber;
}

function subtract() {
  return firstNumber - secondNumber;
}

function multiply() {
  return firstNumber * secondNumber;
}

function divide() {
  return firstNumber / secondNumber;
}

function operate() {
  switch (operator) {
    case "+":
      add();
      break;

    case "-":
      subtract();
      break;

    case "*":
      multiply();
      break;

    case "/":
      divide();
      break;
  }
}