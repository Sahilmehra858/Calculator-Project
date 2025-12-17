let display = document.getElementById("display");
const MAX_LENGTH = 12;

function appendNumber(num) {
  if (display.innerText.length >= MAX_LENGTH) return;
  if (display.innerText == "0") {
    display.innerText = num;
  } else {
    display.innerText += num;
  }
}

function appendOperator(op) {
  if (display.innerText.length >= MAX_LENGTH) return;
  let lastChar = display.innerText.slice(-1);
  if ("+-*/".includes(lastChar)) return;
  display.innerText += op;
}
function clearDisplay() {
  display.innerText = "0";
}
function calculate() {
  try {
    let result = eval(display.innerText).toString();

    if (result.length > MAX_LENGTH) {
      display.innerText = result.slice(0, MAX_LENGTH);
    } else {
      display.innerText = result;
    }
  } catch {
    display.innerText = "Error";
  }
}
function backspace() {
  let current = display.innerText;
  if (current.length > 1) {
    display.innerText = current.slice(0, -1);
  } else {
    display.innerText = "0";
  }
}
document.addEventListener("keydown", function (e) {
  if (!isNaN(e.key)) appendNumber(e.key);

  if ("+-*/".includes(e.key)) appendOperator(e.key);

  if (e.key === "Enter") calculate();

  if (e.key === "Backspace") backspace();

  if (e.key === "Escape") clearDisplay();
});
