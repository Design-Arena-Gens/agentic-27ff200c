export function createCalculator(windowBody) {
    windowBody.innerHTML = `
        <div class="calculator">
            <div class="display">0</div>
            <div class="buttons">
                <button class="btn-op">AC</button>
                <button class="btn-op">+/-</button>
                <button class="btn-op">%</button>
                <button class="btn-op orange">/</button>
                <button class="btn-num">7</button>
                <button class="btn-num">8</button>
                <button class="btn-num">9</button>
                <button class="btn-op orange">*</button>
                <button class="btn-num">4</button>
                <button class="btn-num">5</button>
                <button class="btn-num">6</button>
                <button class="btn-op orange">-</button>
                <button class="btn-num">1</button>
                <button class="btn-num">2</button>
                <button class="btn-num">3</button>
                <button class="btn-op orange">+</button>
                <button class="btn-num zero">0</button>
                <button class="btn-num">.</button>
                <button class="btn-op orange">=</button>
            </div>
        </div>
    `;

    const display = windowBody.querySelector('.display');
    let currentInput = '';
    let operator = '';
    let firstOperand = null;

    windowBody.querySelector('.buttons').addEventListener('click', (e) => {
        if (e.target.tagName !== 'BUTTON') return;

        const button = e.target;
        const value = button.textContent;

        if (button.classList.contains('btn-num')) {
            if (currentInput === '0') {
                currentInput = '';
            }
            currentInput += value;
            display.textContent = currentInput;
        } else if (button.classList.contains('btn-op')) {
            switch (value) {
                case 'AC':
                    currentInput = '0';
                    operator = '';
                    firstOperand = null;
                    display.textContent = currentInput;
                    break;
                case '+/-':
                    currentInput = (parseFloat(currentInput) * -1).toString();
                    display.textContent = currentInput;
                    break;
                case '%':
                    currentInput = (parseFloat(currentInput) / 100).toString();
                    display.textContent = currentInput;
                    break;
                case '=':
                    if (firstOperand !== null && operator) {
                        currentInput = calculate(firstOperand, parseFloat(currentInput), operator).toString();
                        display.textContent = currentInput;
                        firstOperand = null;
                        operator = '';
                    }
                    break;
                default: // operators
                    if (firstOperand === null) {
                        firstOperand = parseFloat(currentInput);
                        operator = value;
                        currentInput = '0';
                    }
                    break;
            }
        }
    });

    function calculate(a, b, op) {
        switch (op) {
            case '+': return a + b;
            case '-': return a - b;
            case '*': return a * b;
            case '/': return a / b;
            default: return b;
        }
    }
}
