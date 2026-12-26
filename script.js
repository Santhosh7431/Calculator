
const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");
const buttons = document.querySelectorAll(".buttons button");
const angleModeButton = document.getElementById("angleMode");

let expression = "";
let previousAnswer = 0;
let angleMode = "DEG";

function updateDisplay() {
    currentDisplay.textContent = expression || "0";
}

function addValue(value) {
    if (expression === "Error") expression = "";
    expression += value;
    updateDisplay();
}

function clearAll() {
    expression = "";
    previousDisplay.textContent = "";
    updateDisplay();
}

function deleteLast() {
    if (expression === "Error") {
        expression = "";
    } else {
        expression = expression.slice(0, -1);
    }
    updateDisplay();
}

function calculate() {
    if (!expression) return;

    try {
        if (typeof math === "undefined") {
            throw new Error("Math.js failed to load");
        }

        let calculation = expression;

        // Convert percentage
        calculation = calculation.replace(
            /(\d+(?:\.\d+)?)%/g,
            "($1/100)"
        );

        const scope = {
            Ans: previousAnswer,
            pi: Math.PI,
            e: Math.E,

            sin: value => Math.sin(
                angleMode === "DEG" ? value * Math.PI / 180 : value
            ),

            cos: value => Math.cos(
                angleMode === "DEG" ? value * Math.PI / 180 : value
            ),

            tan: value => Math.tan(
                angleMode === "DEG" ? value * Math.PI / 180 : value
            )
        };

        const result = math.evaluate(calculation, scope);

        if (typeof result !== "number" || !Number.isFinite(result)) {
            throw new Error("Invalid result");
        }

        previousDisplay.textContent = expression + " =";
        previousAnswer = result;

        expression = Number(result.toPrecision(12)).toString();
        updateDisplay();

    } catch (error) {
        console.error("Calculator error:", error);

        currentDisplay.textContent = "Error";
        expression = "Error";
    }
}

// Button events
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;
        const action = button.dataset.action;

        if (action === "clear") clearAll();
        else if (action === "delete") deleteLast();
        else if (action === "equals") calculate();
        else if (value) addValue(value);
    });
});

// DEG / RAD
angleModeButton.addEventListener("click", () => {
    angleMode = angleMode === "DEG" ? "RAD" : "DEG";
    angleModeButton.textContent = angleMode;
});

// Keyboard support
document.addEventListener("keydown", event => {
    const key = event.key;

    if (/^[0-9.]$/.test(key)) {
        addValue(key);
    } else if (["+", "-", "*", "/", "(", ")", "^", "%", "!"].includes(key)) {
        addValue(key);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    } else if (key === "Backspace") {
        deleteLast();
    } else if (key === "Escape") {
        clearAll();
    }
});

updateDisplay();
