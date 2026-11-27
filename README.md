# Ex04 Simple Calculator - React Project

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM

** App.css **
```css

.app {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 30px 16px;
}

.calculator {
  width: 100%;
  max-width: 390px;
  padding: 28px;
  background: #171a24;
  border: 1px solid #2c3040;
  border-radius: 25px;
  box-shadow: 0 25px 70px rgba(0, 0, 0, 0.4);
}

.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 25px;
}

.eyebrow,
.display-label {
  color: #858ba0;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2px;
}

.top-bar h1 {
  margin-top: 6px;
  font-size: 25px;
  font-weight: 700;
}

.status-dot {
  width: 11px;
  height: 11px;
  background: #55d6a3;
  border-radius: 50%;
  box-shadow: 0 0 15px #55d6a388;
}

.display {
  min-height: 125px;
  padding: 18px;
  margin-bottom: 20px;
  background: #10131c;
  border: 1px solid #282d3c;
  border-radius: 16px;
  text-align: right;
  overflow: hidden;
}

.display-value {
  margin-top: 12px;
  color: #ffffff;
  font-size: clamp(30px, 8vw, 42px);
  font-weight: 600;
  white-space: nowrap;
  overflow-x: auto;
}

.keyboard-hint {
  margin-top: 9px;
  color: #73798d;
  font-size: 10px;
}

.button-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 11px;
}

.calc-button {
  min-height: 61px;
  border: none;
  border-radius: 14px;
  background: #242938;
  color: #f2f3f8;
  font-size: 20px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s ease;
}

.calc-button:hover {
  background: #343b4f;
  transform: translateY(-2px);
}

.calc-button:active {
  transform: scale(0.95);
}

.calc-button.utility {
  background: #30364a;
  color: #73d9bd;
}

.calc-button.operator {
  background: #29394a;
  color: #69c9f5;
}

.calc-button.equals {
  background: #5c74ed;
  color: white;
  box-shadow: 0 5px 18px #5c74ed44;
}

.calc-button.equals:hover {
  background: #7187ff;
}

.history {
  margin-top: 25px;
  padding-top: 17px;
  border-top: 1px solid #2c3040;
}

.history-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  color: #858ba0;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1px;
}

.history-heading button {
  border: none;
  background: transparent;
  color: #70bce9;
  font-size: 10px;
  cursor: pointer;
}

.empty-history {
  margin-top: 13px;
  color: #73798d;
  font-size: 12px;
}

.history-item {
  margin-top: 10px;
  color: #c6c9d5;
  font-size: 13px;
  text-align: right;
}

.footer-text {
  margin-top: 20px;
  color: #666d80;
  font-size: 10px;
  text-align: center;
}

@media (max-width: 420px) {
  .calculator {
    padding: 21px;
  }

  .calc-button {
    min-height: 56px;
  }
}

```
** App.jsx **
```jsx

import { useState, useEffect } from "react";
import "./App.css";

function calculate(expression) {
  const tokens = expression.match(/\d*\.?\d+|[+\-*/%]/g);

  if (!tokens || tokens.join("") !== expression.replace(/\s/g, "")) {
    throw new Error("Invalid expression");
  }

  let position = 0;

  function factor() {
    const token = tokens[position++];

    if (token === "+") return factor();
    if (token === "-") return -factor();

    if (token === undefined || !/^\d*\.?\d+$/.test(token)) {
      throw new Error("Invalid number");
    }

    let value = Number(token);

    if (tokens[position] === "%") {
      position++;
      value /= 100;
    }

    return value;
  }

  function term() {
    let value = factor();

    while (tokens[position] === "*" || tokens[position] === "/") {
      const operator = tokens[position++];
      const next = factor();

      if (operator === "/" && next === 0) {
        throw new Error("Cannot divide by zero");
      }

      value = operator === "*" ? value * next : value / next;
    }

    return value;
  }

  function expressionValue() {
    let value = term();

    while (tokens[position] === "+" || tokens[position] === "-") {
      const operator = tokens[position++];
      const next = term();
      value = operator === "+" ? value + next : value - next;
    }

    return value;
  }

  const result = expressionValue();

  if (position !== tokens.length || !Number.isFinite(result)) {
    throw new Error("Invalid calculation");
  }

  return Number(result.toPrecision(12)).toString();
}

function App() {
  const [display, setDisplay] = useState("0");
  const [history, setHistory] = useState([]);
  const [justCalculated, setJustCalculated] = useState(false);

  const buttons = [
    ["AC", "DEL", "%", "÷"],
    ["7", "8", "9", "×"],
    ["4", "5", "6", "−"],
    ["1", "2", "3", "+"],
    ["00", "0", ".", "="],
  ];

  function handleButton(value) {
    if (value === "AC") {
      setDisplay("0");
      setJustCalculated(false);
      return;
    }

    if (value === "DEL") {
      setDisplay((current) => current.length > 1 ? current.slice(0, -1) : "0");
      setJustCalculated(false);
      return;
    }

    if (value === "=") {
      try {
        const expression = display
          .replace(/×/g, "*")
          .replace(/÷/g, "/")
          .replace(/−/g, "-");

        const result = calculate(expression);
        setHistory((old) => [`${display} = ${result}`, ...old].slice(0, 5));
        setDisplay(result);
        setJustCalculated(true);
      } catch {
        setDisplay("Error");
        setJustCalculated(true);
      }
      return;
    }

    setDisplay((current) => {
      const isOperator = ["+", "−", "×", "÷", "%"].includes(value);

      if (current === "Error" || (justCalculated && !isOperator)) {
        setJustCalculated(false);
        return value === "." ? "0." : value;
      }

      setJustCalculated(false);

      if (current === "0" && value !== "." && !isOperator) {
        return value;
      }

      if (value === "." && current.split(/[+\-×÷%]/).pop().includes(".")) {
        return current;
      }

      if (isOperator && ["+", "−", "×", "÷", "%"].includes(current.slice(-1))) {
        return current.slice(0, -1) + value;
      }

      return current + value;
    });
  }

  useEffect(() => {
    function handleKeyDown(event) {
      const key = event.key;

      if (/^[0-9.]$/.test(key)) handleButton(key);
      else if (key === "+") handleButton("+");
      else if (key === "-") handleButton("−");
      else if (key === "*") handleButton("×");
      else if (key === "/") {
        event.preventDefault();
        handleButton("÷");
      }
      else if (key === "%") handleButton("%");
      else if (key === "Enter" || key === "=") {
        event.preventDefault();
        handleButton("=");
      }
      else if (key === "Backspace") handleButton("DEL");
      else if (key === "Escape") handleButton("AC");
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  return (
    <main className="app">
      <section className="calculator">
        <div className="top-bar">
          <div>
            <p className="eyebrow">SMART CALCULATOR</p>
            <h1>Calculator</h1>
          </div>
          <div className="status-dot" title="Ready"></div>
        </div>

        <div className="display">
          <p className="display-label">DISPLAY</p>
          <div className="display-value" title={display}>{display}</div>
          <p className="keyboard-hint">Use your keyboard or click the buttons</p>
        </div>

        <div className="button-grid">
          {buttons.flat().map((button) => (
            <button
              key={button}
              className={[
                "calc-button",
                button === "=" ? "equals" : "",
                ["+", "−", "×", "÷"].includes(button) ? "operator" : "",
                ["AC", "DEL", "%"].includes(button) ? "utility" : "",
              ].join(" ")}
              onClick={() => handleButton(button)}
            >
              {button}
            </button>
          ))}
        </div>

        <div className="history">
          <div className="history-heading">
            <span>RECENT CALCULATIONS</span>
            <button onClick={() => setHistory([])}>Clear history</button>
          </div>
          {history.length === 0 ? (
            <p className="empty-history">Your calculations will appear here.</p>
          ) : (
            history.map((item, index) => (
              <p className="history-item" key={`${item}-${index}`}>{item}</p>
            ))
          )}
        </div>

        <p className="footer-text">Designed for simple calculations</p>
      </section>
    </main>
  );
}

export default App;

```
** main.jsx **
```jsx

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

```


## OUTPUT
![alt text](image.png)

## RESULT
The program for developing a simple calculator in React.js is executed successfully.
