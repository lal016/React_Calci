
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
