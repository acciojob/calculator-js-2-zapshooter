//your JS code here. If required.
const display = document.getElementById('display');
let expression = '';
let justEvaluated = false;

function updateDisplay(val) {
  display.textContent = val || '0';
  // Shrink font for long expressions
  if (val.length > 12) {
    display.style.fontSize = '1.6rem';
  } else if (val.length > 8) {
    display.style.fontSize = '2rem';
  } else {
    display.style.fontSize = '2.4rem';
  }
}

function appendVal(val) {
  if (justEvaluated) {
    // After =, if user types a number/bracket, start fresh; if operator, continue
    const operators = ['+', '-', '*', '/'];
    if (!operators.includes(val)) {
      expression = '';
    }
    justEvaluated = false;
  }
  expression += val;
  updateDisplay(expression);
}

function clearAll() {
  expression = '';
  justEvaluated = false;
  updateDisplay('0');
}

function backspace() {
  if (justEvaluated) {
    expression = '';
    justEvaluated = false;
    updateDisplay('0');
    return;
  }
  expression = expression.slice(0, -1);
  updateDisplay(expression || '0');
}

function calculate() {
  if (!expression) return;
  try {
    // Replace display * and / with JS operators (already correct here)
    const result = Function('"use strict"; return (' + expression + ')')();
    if (!isFinite(result)) {
      updateDisplay('Error');
      expression = '';
    } else {
      // Avoid floating point noise
      const rounded = parseFloat(result.toPrecision(12)).toString();
      expression = rounded;
      updateDisplay(rounded);
      justEvaluated = true;
    }
  } catch (e) {
    updateDisplay('Error');
    expression = '';
    justEvaluated = false;
  }
}

// Keyboard support
document.addEventListener('keydown', (e) => {
  const key = e.key;
  if (key >= '0' && key <= '9') appendVal(key);
  else if (key === '+') appendVal('+');
  else if (key === '-') appendVal('-');
  else if (key === '*') appendVal('*');
  else if (key === '/') { e.preventDefault(); appendVal('/'); }
  else if (key === '(') appendVal('(');
  else if (key === ')') appendVal(')');
  else if (key === '.') appendVal('.');
  else if (key === 'Enter' || key === '=') calculate();
  else if (key === 'Backspace') backspace();
  else if (key === 'Escape' || key === 'c' || key === 'C') clearAll();
});