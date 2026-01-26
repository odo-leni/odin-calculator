let firstNumber = null;
let operator = null;
let secondNumber = null;
let result = null;

const operationDisplay = document.querySelector(".display");
const errorDisplay = document.querySelector(".error");
const dotButton = document.querySelector(".dot");

const btns = document.querySelectorAll("button");
btns.forEach((btn) => {
  if (btn.className === "clear") {
    btn.addEventListener("mouseenter", (e) => e.target.style.backgroundColor = "#ff5e54");
    btn.addEventListener("mouseleave", (e) => e.target.style.backgroundColor = "#ff3b30");

    btn.addEventListener("click", (e) => {
      clean();
    });
  }

  if (btn.className === "backspace") {
    btn.addEventListener("mouseenter", (e) => e.target.style.backgroundColor = "#ff5e54");
    btn.addEventListener("mouseleave", (e) => e.target.style.backgroundColor = "#ff3b30");

    btn.addEventListener("click", (e) => {
      backspace();
    });
  }

  if (btn.className === "number") {
    btn.addEventListener("mouseenter", (e) => e.target.style.backgroundColor = "#777");
    btn.addEventListener("mouseleave", (e) => e.target.style.backgroundColor = "#555");

    btn.addEventListener("click", (e) => {
      addNumber(e.target.textContent);
    });
  }

  if (btn.className === "dot") {
    function updateCursor(e) {
      if (!e.target.disabled) {
        e.target.style.cursor = "pointer";
        e.target.style.backgroundColor = "#777";
      } else {
        e.target.style.cursor = "not-allowed";
      }
    }

    btn.addEventListener("mouseenter", (e) => {
      updateCursor(e);
    });
    btn.addEventListener("mousemove", (e) => {
      updateCursor(e);
    });
    btn.addEventListener("mouseleave", (e) => e.target.style.backgroundColor = "#555");

    btn.addEventListener("click", (e) => {
      addDot();
    });
  }

  if (btn.className === "operator") {
    btn.addEventListener("mouseenter", (e) => e.target.style.backgroundColor = "#ffaa33");
    btn.addEventListener("mouseleave", (e) => e.target.style.backgroundColor = "#ff9500");

    btn.addEventListener("click", (e) => {
      addOperator(e.target.textContent);
    });
  }

  if (btn.className === "equals") {
    btn.addEventListener("mouseenter", (e) => e.target.style.backgroundColor = "#5de073");
    btn.addEventListener("mouseleave", (e) => e.target.style.backgroundColor = "#4cd964");

    btn.addEventListener("click", (e) => {
      operate();
    });
  }
});

document.addEventListener("keydown", (e) => {
  console.log(e.key);
  switch (e.key) {
    case "0":
    case "1":
    case "2":
    case "3":
    case "4":
    case "5":
    case "6":
    case "7":
    case "8":
    case "9":
      addNumber(e.key);
      break;

    case ".":
      addDot();
      break;

    case "/":
    case "*":
    case "+":
    case "-":
      addOperator(e.key);
      break;

    case "Enter":
      operate();
      break;

    case "Escape":
      clean();
      break;

    case "Backspace":
      backspace();
      break;
  }
});

function clean() {
  showError("");
  display("");
  dotButton.disabled = false;
  firstNumber = null;
  secondNumber = null;
  operator = null;
  result = null;
}

function backspace() {
  if (secondNumber != null) {
    if (secondNumber.length > 0) {
      secondNumber = secondNumber.substring(0, secondNumber.length - 1);
    }
    if (secondNumber.length == 0) {
      secondNumber = null;
      display(`${firstNumber} ${operator}`);
    } else {
      display(`${firstNumber} ${operator} ${secondNumber}`);
    }
  }
  else if (operator != null) {
    operator = null;
    display(firstNumber);
  }
  else if (firstNumber != null) {
    if (firstNumber.length > 0) {
      firstNumber = firstNumber.substring(0, firstNumber.length - 1);
    }
    if (firstNumber.length == 0) {
      firstNumber = null;
      clean("");
    } else {
      display(firstNumber);
    }
  }
}

function display(message) {
  operationDisplay.textContent = message;
}

function displayResult(result) {
  operationDisplay.textContent = result;
  dotButton.disabled = false;
  firstNumber = null;
  secondNumber = null;
  operator = null;
}

function showError(message) {
  errorDisplay.textContent = message;
}

function addNumber(num) {
  showError("");
  if (operator === null) {
    if (firstNumber === null) {
      firstNumber = "";
    }
    firstNumber += num;
    display(firstNumber);
  }
  else {
    if (secondNumber === null) {
      secondNumber = "";
    }
    secondNumber += num;
    display(`${firstNumber} ${operator} ${secondNumber}`);
  }
}

function addDot() {
  if (!dotButton.disabled) {
    addNumber(".");
  }
  if (operator === null) {
    if (firstNumber.includes(".")) {
      dotButton.disabled = true;
    } else {
      dotButton.disabled = false;
    }
  } else {
    if (secondNumber.includes(".")) {
      dotButton.disabled = true;
    } else {
      dotButton.disabled = false;
    }
  }

}

function addOperator(op) {
  showError("");

  if (firstNumber === null) {
    return showError("Input a number!");
  }

  operator = op;
  display(`${firstNumber} ${operator}`);
  dotButton.disabled = false;
}

function add() {
  result = Number(firstNumber) + Number(secondNumber);
}

function subtract() {
  result = Number(firstNumber) - Number(secondNumber);
}

function multiply() {
  result = Number(firstNumber) * Number(secondNumber);
}

function divide() {
  result = Number(firstNumber) / Number(secondNumber);
}

function operate() {
  showError("");
  if (firstNumber === null) {
    return showError("Input a number!");
  }

  if (operator === null) {
    return showError("Input an operator!");
  }

  if (secondNumber === null) {
    return showError("Input a number!");
  }

  if (operator === "/" && secondNumber == 0) {
    return showError("Divide by 0 not possible!");
  }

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

  const resultRounded = parseFloat(result.toFixed(16))
  displayResult(resultRounded);
}