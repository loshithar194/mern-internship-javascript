
let display = document.getElementById("display");
let error = document.getElementById("error");

function addValue(value) {
    display.value += value;
    error.innerText = "";
}

function clearDisplay() {
    display.value = "";
    error.innerText = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
    error.innerText = "";
}

function calculate() {
    let expression = display.value;

    if (expression === "") {
        error.innerText = "Please enter a number";
        return;
    }

    if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
        error.innerText = "Invalid input";
        return;
    }

    try {
        let result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        display.value = result;
        error.innerText = "";

    } catch (e) {
        error.innerText = "Invalid expression";
    }
}
