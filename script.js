const display = document.getElementById("display");

function appendValue(value) {
  // prevent leading zeros in a weird way while still allowing 0 as valid input
  display.value = (display.value || "") + value;
}

function clearDisplay() {
  display.value = "";
}

function deleteChar() {
  display.value = display.value.slice(0, -1);
}

function calculateResult() {
  try {
    // evaluate safely-ish (note: eval is used here for simplicity)
    // You can replace this with a proper parser for production.
    const result = eval(display.value);
    display.value = (result === undefined) ? "" : String(result);
  } catch (err) {
    display.value = "Error";
    setTimeout(() => (display.value = ""), 900);
  }
}
