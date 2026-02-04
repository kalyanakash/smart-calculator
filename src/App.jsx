import { useState } from 'react';
import './App.css';

function App() {
  const [currentValue, setCurrentValue] = useState('');
  const [firstValue, setFirstValue] = useState('');
  const [operator, setOperator] = useState('');

  const press = (value) => {
    if (!isNaN(value)) {
      setCurrentValue(currentValue + value);
    } else {
      setOperator(value);
      setFirstValue(currentValue);
      setCurrentValue('');
    }
  };

  const calculate = () => {
    const num1 = parseFloat(firstValue);
    const num2 = parseFloat(currentValue);
    let result = 0;

    if (operator === '+') result = num1 + num2;
    if (operator === '-') result = num1 - num2;
    if (operator === '*') result = num1 * num2;
    if (operator === '/') result = num1 / num2;

    setCurrentValue(result.toString());
    setFirstValue('');
    setOperator('');
  };

  const clearDisplay = () => {
    setCurrentValue('');
    setFirstValue('');
    setOperator('');
  };

  return (
    <div className="calculator">
      <input type="text" value={currentValue} disabled id="display" />

      <div className="buttons">
        {['7','8','9','/','4','5','6','*','1','2','3','-','0','C','=','+'].map((btn) => (
          <button
            key={btn}
            onClick={() => {
              if (btn === 'C') clearDisplay();
              else if (btn === '=') calculate();
              else press(btn);
            }}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
