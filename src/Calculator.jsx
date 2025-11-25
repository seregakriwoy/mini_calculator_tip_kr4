import React, { useState } from 'react';
import './Calculator.css';

const Calculator = () => {
  const [display, setDisplay] = useState('0');
  const [firstOperand, setFirstOperand] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForSecondOperand, setWaitingForSecondOperand] = useState(false);

  const inputDigit = (digit) => {
    if (waitingForSecondOperand) {
      setDisplay(String(digit));
      setWaitingForSecondOperand(false);
    } else {
      setDisplay(display === '0' ? String(digit) : display + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForSecondOperand) {
      setDisplay('0.');
      setWaitingForSecondOperand(false);
      return;
    }

    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const clearDisplay = () => {
    setDisplay('0');
    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecondOperand(false);
  };

  const performOperation = (nextOperator) => {
    const inputValue = parseFloat(display);

    if (firstOperand === null) {
      setFirstOperand(inputValue);
    } else if (operator) {
      const result = calculate(firstOperand, inputValue, operator);
      setDisplay(String(result));
      setFirstOperand(result);
    }

    setWaitingForSecondOperand(true);
    setOperator(nextOperator);
  };

  const calculate = (firstOperand, secondOperand, operator) => {
    switch (operator) {
      case '+':
        return firstOperand + secondOperand;
      case '-':
        return firstOperand - secondOperand;
      case '*':
        return firstOperand * secondOperand;
      case '/':
        if (secondOperand === 0) {
          alert('Ошибка: деление на ноль!');
          return 0;
        }
        return firstOperand / secondOperand;
      default:
        return secondOperand;
    }
  };

  const handleEquals = () => {
    const inputValue = parseFloat(display);
    
    if (firstOperand !== null && operator) {
      const result = calculate(firstOperand, inputValue, operator);
      setDisplay(String(result));
      setFirstOperand(null);
      setOperator(null);
      setWaitingForSecondOperand(true);
    }
  };

  return (
    <div className="calculator">
      <h1>Мини-калькулятор</h1>
      <div className="calculator-display">{display}</div>
      <div className="calculator-buttons">
        <div className="button-row">
          <button className="button clear" onClick={clearDisplay}>C</button>
          <button className="button operator" onClick={() => performOperation('/')}>/</button>
          <button className="button operator" onClick={() => performOperation('*')}>×</button>
          <button className="button operator" onClick={() => performOperation('-')}>-</button>
        </div>
        <div className="button-row">
          <button className="button digit" onClick={() => inputDigit(7)}>7</button>
          <button className="button digit" onClick={() => inputDigit(8)}>8</button>
          <button className="button digit" onClick={() => inputDigit(9)}>9</button>
          <button className="button operator" onClick={() => performOperation('+')}>+</button>
        </div>
        <div className="button-row">
          <button className="button digit" onClick={() => inputDigit(4)}>4</button>
          <button className="button digit" onClick={() => inputDigit(5)}>5</button>
          <button className="button digit" onClick={() => inputDigit(6)}>6</button>
          <button className="button equals" onClick={handleEquals}>=</button>
        </div>
        <div className="button-row">
          <button className="button digit" onClick={() => inputDigit(1)}>1</button>
          <button className="button digit" onClick={() => inputDigit(2)}>2</button>
          <button className="button digit" onClick={() => inputDigit(3)}>3</button>
          <button className="button digit zero" onClick={() => inputDigit(0)}>0</button>
        </div>
        <div className="button-row">
          <button className="button decimal" onClick={inputDecimal}>.</button>
        </div>
      </div>
    </div>
  );
};

export default Calculator;