 import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [exp, setExp] = useState("");
  const [ans, setAns] = useState("");
  const [isOn, setIsOn] = useState(true);
  const [showAbout, setShowAbout] = useState(false);

  const add = (v) => { if (!isOn) return; setExp((p) => p + v); };
  const clear = () => { if (!isOn) return; setExp(""); };
  const del = () => { if (!isOn) return; setExp((p) => p.slice(0,-1)); };
  const turnOn = () => { setIsOn(true); setExp(""); setAns(""); };
  const turnOff = () => { setIsOn(false); setExp(""); setAns(""); };

  const calculate = () => {
    if (!isOn) return;
    try {
      let e = exp
        .replace(/×/g,"*")
        .replace(/÷/g,"/")
        .replace(/π/g,"Math.PI")
        .replace(/\bANS\b/g, ans || 0)
        .replace(/\be\b/g,"Math.E")
        .replace(/√/g,"Math.sqrt")
        .replace(/sin⁻¹/g,"Math.asin")
        .replace(/cos⁻¹/g,"Math.acos")
        .replace(/tan⁻¹/g,"Math.atan")
        .replace(/sin/g,"Math.sin")
        .replace(/cos/g,"Math.cos")
        .replace(/tan/g,"Math.tan")
        .replace(/log/g,"Math.log10")
        .replace(/ln/g,"Math.log");

      const result = eval(e);
      setAns(result);
      setExp(result.toString());
    } catch {
      setExp("Error");
    }
  };

  if (showAbout) {
    return (
      <div className="calc">
        <h2>About This Calculator</h2>
        <div className="about-text">
          <p>It is a scientific calculator mainly focused on students.</p>

          <p><strong>Quick Usage Guide:</strong></p>
          <ul>
            <li>Use numeric buttons (0–9) to input numbers.</li>
            <li>Use operators (+, −, ×, ÷) for calculations.</li>
            <li>Use scientific buttons like sin, cos, tan, log, ln, √ for advanced calculations.</li>
            <li>AC clears the expression, DEL deletes the last character.</li>
            <li>ON/OFF buttons toggle the calculator power.</li>
            <li>ANS refers to the last answer.</li>
            <li>Use brackets () to control calculation order.</li>
          </ul>

          <p><strong>Sine Theory & Usage:</strong></p>
          <ul>
            <li>Sine (sin) = opposite / hypotenuse in a right triangle.</li>
            <li>Example: <code>sin(π/2)</code> → 1.</li>
            <li>Inverse sine: <code>sin⁻¹(1)</code> → π/2 radians.</li>
            <li>Degrees → radians: multiply by π/180. Example: <code>sin(30*π/180)</code> → 0.5</li>
          </ul>

          <button className="insta"><a href="https://www.instagram.com/mv.devlop?igsh=MTl2czE3eGRwZmdyaw==">Instagram</a></button>
          <br />
          
        </div>
        <button className="back-button" onClick={() => setShowAbout(false)}>Back</button>
      </div>
    );
  }

  return (
    <div className="calc">
      {/* HEADER */}
      <div className="header">
        <div className="header-left" style={{ fontSize: "10px" }}>MV-001</div>
        <div className="header-center" style={{ fontSize: "13px", }}>E-CALCULATOR</div>
        <div className="header-right">
          <button className="about-btn" onClick={() => setShowAbout(true)}>About</button>
        </div>
      </div>

      <input
        className="display"
        value={isOn ? exp || "0" : ""}
        placeholder={isOn ? "" : "OFF"}
        readOnly
      />

      {/* POWER & CLEAR */}
      <div className="row">
        <button className="power-clear" onClick={turnOn}>ON</button>
        <button className="power-clear" onClick={turnOff}>OFF</button>
        <button className="power-clear" onClick={clear}>AC</button>
        <button className="power-clear" onClick={del}>DEL</button>
      </div>

      {/* SCIENTIFIC BUTTONS */}
      <div className="row">
        <button onClick={() => add("sin(")}>sin</button>
        <button onClick={() => add("cos(")}>cos</button>
        <button onClick={() => add("tan(")}>tan</button>
        <button onClick={() => add("π")}>π</button>
      </div>

      <div className="row">
        <button onClick={() => add("sin⁻¹(")}>sin⁻¹</button>
        <button onClick={() => add("cos⁻¹(")}>cos⁻¹</button>
        <button onClick={() => add("tan⁻¹(")}>tan⁻¹</button>
        <button onClick={() => add("ANS")}>ANS</button>
      </div>

      <div className="row">
        <button onClick={() => add("log(")}>log</button>
        <button onClick={() => add("ln(")}>ln</button>
        <button onClick={() => add("√(")}>√</button>
        <button onClick={() => add("*10**(")}>×10ˣ</button>
      </div>

      <div className="row">
        <button onClick={() => add("(")}>(</button>
        <button onClick={() => add(")")}>)</button>
        <button onClick={() => add(",")}>,</button>
        <button onClick={() => add("**2")}>x²</button>
      </div>

      <div className="row">
        <button onClick={() => add("7")}>7</button>
        <button onClick={() => add("8")}>8</button>
        <button onClick={() => add("9")}>9</button>
        <button className="operator" onClick={() => add("÷")}>÷</button>
      </div>

      <div className="row">
        <button onClick={() => add("4")}>4</button>
        <button onClick={() => add("5")}>5</button>
        <button onClick={() => add("6")}>6</button>
        <button className="operator" onClick={() => add("×")}>×</button>
      </div>

      <div className="row">
        <button onClick={() => add("1")}>1</button>
        <button onClick={() => add("2")}>2</button>
        <button onClick={() => add("3")}>3</button>
        <button className="operator" onClick={() => add("-")}>−</button>
      </div>

      <div className="row">
        <button onClick={() => add("0")}>0</button>
        <button onClick={() => add(".")}>.</button>
        <button className="equals" onClick={calculate}>=</button>
        <button className="operator" onClick={() => add("+")}>+</button>
      </div>
    </div>
  );
}
