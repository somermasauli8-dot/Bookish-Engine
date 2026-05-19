let display = document.getElementById('display');
let currentInput = '0';
let previousInput = '';
let operator = null;
let shouldResetDisplay = false;

// Get button references
const clearBtn = document.getElementById('clear');
const deleteBtn = document.getElementById('delete');
const equalsBtn = document.getElementById('equals');

// Event listeners
clearBtn.addEventListener('click', clearCalculator);
deleteBtn.addEventListener('click', deleteLastCharacter);
equalsBtn.addEventListener('click', calculate);

// Keyboard support
document.addEventListener('keydown', handleKeyboard);

/**
 * Append a number to the current input
 * @param {string} num - The number to append
 */
function appendNumber(num) {
    // Reset display if a calculation was just performed
    if (shouldResetDisplay) {
        currentInput = num;
        shouldResetDisplay = false;
    } else {
        // Prevent multiple decimal points
        if (num === '.' && currentInput.includes('.')) {
            return;
        }
        // Replace '0' with the first number entered (unless it's a decimal)
        if (currentInput === '0' && num !== '.') {
            currentInput = num;
        } else {
            currentInput += num;
        }
    }
    updateDisplay();
}

/**
 * Append an operator to the expression
 * @param {string} op - The operator (+, -, *, /)
 */
function appendOperator(op) {
    // If there's already an operator, calculate the result first
    if (operator !== null && !shouldResetDisplay) {
        calculate();
    }
    
    previousInput = currentInput;
    operator = op;
    shouldResetDisplay = true;
}

/**
 * Perform the calculation
 */
function calculate() {
    if (operator === null || shouldResetDisplay) {
        return;
    }

    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    // Input validation
    if (isNaN(prev) || isNaN(current)) {
        currentInput = 'Error';
        updateDisplay();
        return;
    }

    // Perform calculation based on operator
    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            // Division by zero check
            if (current === 0) {
                currentInput = 'Error';
                updateDisplay();
                operator = null;
                shouldResetDisplay = true;
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }

    // Round to avoid floating point errors
    result = Math.round(result * 100000000) / 100000000;
    
    currentInput = result.toString();
    operator = null;
    shouldResetDisplay = true;
    updateDisplay();
}

/**
 * Clear the calculator
 */
function clearCalculator() {
    currentInput = '0';
    previousInput = '';
    operator = null;
    shouldResetDisplay = false;
    updateDisplay();
}

/**
 * Delete the last character from the display
 */
function deleteLastCharacter() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

/**
 * Update the display with current input
 */
function updateDisplay() {
    display.value = currentInput;
}

/**
 * Handle keyboard input
 * @param {KeyboardEvent} event - The keyboard event
 */
function handleKeyboard(event) {
    const key = event.key;

    // Number keys (0-9)
    if (key >= '0' && key <= '9') {
        appendNumber(key);
    }
    // Operators
    else if (key === '+' || key === '-' || key === '*' || key === '/') {
        event.preventDefault();
        appendOperator(key);
    }
    // Decimal point
    else if (key === '.') {
        appendNumber('.');
    }
    // Enter key for equals
    else if (key === 'Enter') {
        event.preventDefault();
        calculate();
    }
    // Backspace for delete
    else if (key === 'Backspace') {
        event.preventDefault();
        deleteLastCharacter();
    }
    // Escape for clear
    else if (key === 'Escape') {
        clearCalculator();
    }
}

// Initialize display
updateDisplay();
