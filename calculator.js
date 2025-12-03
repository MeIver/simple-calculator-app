/**
 * Simple Calculator
 */

class Calculator {
    constructor() {
        this.currentInput = '0';
        this.previousInput = '';
        this.operation = null;
        this.shouldResetScreen = false;
    }

    // Add two numbers
    add(a, b) {
        return a + b;
    }

    // Subtract two numbers
    subtract(a, b) {
        return a - b;
    }

    // Multiply two numbers
    multiply(a, b) {
        return a * b;
    }

    // Divide two numbers
    divide(a, b) {
        if (b === 0) {
            throw new Error('Division by zero');
        }
        return a / b;
    }

    // Clear calculator
    clear() {
        this.currentInput = '0';
        this.previousInput = '';
        this.operation = null;
        return '0';
    }

    // Delete last character
    delete() {
        if (this.currentInput.length === 1) {
            this.currentInput = '0';
        } else {
            this.currentInput = this.currentInput.slice(0, -1);
        }
        return this.currentInput;
    }

    // Append number to current input
    appendNumber(number) {
        if (this.shouldResetScreen) {
            this.currentInput = '';
            this.shouldResetScreen = false;
        }

        if (number === '.' && this.currentInput.includes('.')) {
            return this.currentInput;
        }

        if (this.currentInput === '0' && number !== '.') {
            this.currentInput = number;
        } else {
            this.currentInput += number;
        }

        return this.currentInput;
    }

    // Choose operation
    chooseOperation(op) {
        if (this.currentInput === '') return;

        if (this.previousInput !== '') {
            this.compute();
        }

        this.operation = op;
        this.previousInput = this.currentInput;
        this.currentInput = '';

        return this.currentInput;
    }

    // Compute result
    compute() {
        let computation;
        const prev = parseFloat(this.previousInput);
        const current = parseFloat(this.currentInput);

        if (isNaN(prev) || isNaN(current)) return;

        switch (this.operation) {
            case '+':
                computation = this.add(prev, current);
                break;
            case '-':
                computation = this.subtract(prev, current);
                break;
            case '×':
                computation = this.multiply(prev, current);
                break;
            case '÷':
                if (current === 0) {
                    throw new Error('Cannot divide by zero');
                }
                computation = this.divide(prev, current);
                break;
            default:
                return;
        }

        this.currentInput = computation.toString();
        this.operation = null;
        this.previousInput = '';
        this.shouldResetScreen = true;

        return this.currentInput;
    }

    // Get current display value
    getDisplayNumber(number) {
        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];

        let integerDisplay;
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('en', {
                maximumFractionDigits: 0
            });
        }

        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    // Update display
    updateDisplay() {
        const currentDisplay = this.getDisplayNumber(this.currentInput);

        if (this.operation != null) {
            const previousDisplay = this.getDisplayNumber(this.previousInput);
            return `${previousDisplay} ${this.operation} ${currentDisplay}`;
        } else {
            return currentDisplay;
        }
    }

    // Handle keyboard input
    handleKeyboardInput(key) {
        if ((key >= '0' && key <= '9') || key === '.') {
            return this.appendNumber(key);
        }

        if (key === '+' || key === '-' || key === '*' || key === '/') {
            let operation;
            switch (key) {
                case '+':
                    operation = '+';
                    break;
                case '-':
                    operation = '-';
                    break;
                case '*':
                    operation = '×';
                    break;
                case '/':
                    operation = '÷';
                    break;
            }
            return this.chooseOperation(operation);
        }

        if (key === 'Enter' || key === '=') {
            return this.compute();
        }

        if (key === 'Backspace') {
            return this.delete();
        }

        if (key === 'Escape') {
            return this.clear();
        }

        return this.currentInput;
    }
}

// Export for Node.js environment
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Calculator;
}

// For browser environment
if (typeof window !== 'undefined') {
    window.Calculator = Calculator;

    // Initialize calculator when DOM is loaded
    document.addEventListener('DOMContentLoaded', () => {
        const calculator = new Calculator();

        // Get DOM elements
        const display = document.querySelector('[data-display]');
        const numberButtons = document.querySelectorAll('[data-number]');
        const operationButtons = document.querySelectorAll('[data-operation]');
        const equalsButton = document.querySelector('[data-equals]');
        const clearButton = document.querySelector('[data-clear]');
        const deleteButton = document.querySelector('[data-delete]');

        // Update display
        function updateDisplay() {
            if (display) {
                display.textContent = calculator.updateDisplay() || '0';
            }
        }

        // Number button click handlers
        numberButtons.forEach(button => {
            button.addEventListener('click', () => {
                calculator.appendNumber(button.textContent);
                updateDisplay();
            });
        });

        // Operation button click handlers
        operationButtons.forEach(button => {
            button.addEventListener('click', () => {
                calculator.chooseOperation(button.textContent);
                updateDisplay();
            });
        });

        // Equals button click handler
        if (equalsButton) {
            equalsButton.addEventListener('click', () => {
                try {
                    calculator.compute();
                    updateDisplay();
                } catch (error) {
                    if (display) {
                        display.textContent = 'Error';
                    }
                }
            });
        }

        // Clear button click handler
        if (clearButton) {
            clearButton.addEventListener('click', () => {
                calculator.clear();
                updateDisplay();
            });
        }

        // Delete button click handler
        if (deleteButton) {
            deleteButton.addEventListener('click', () => {
                calculator.delete();
                updateDisplay();
            });
        }

        // Keyboard support
        document.addEventListener('keydown', event => {
            event.preventDefault();
            calculator.handleKeyboardInput(event.key);
            updateDisplay();
        });

        // Initial display update
        updateDisplay();
    });
}