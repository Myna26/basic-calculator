let display = document.getElementById("display");


function appendValue(value) {
  display.value += value;
}

// Function to clear all input
function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    // Evaluate the expression inside display
    let result = eval(display.value);
    display.value = result;
  } catch (error) {
    display.value = "Error";
  }
}