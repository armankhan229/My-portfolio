/**
 * Calculator App - Scientific-lite calculator with keyboard support
 */

const CalculatorApp = (function() {
    let calculator = null;
    
    class CalculatorInstance {
        constructor(container) {
            this.container = container;
            this.displayValue = '0';
            this.firstOperand = null;
            this.waitingForSecondOperand = false;
            this.operator = null;
            
            this.init();
        }
        
        init() {
            this.container.innerHTML = `
                <div class="calculator-app">
                    <div class="calculator-display" id="calc-display">0</div>
                    <div class="calculator-buttons">
                        <button class="calc-btn function" data-action="clear">AC</button>
                        <button class="calc-btn function" data-action="sign">+/-</button>
                        <button class="calc-btn function" data-action="percent">%</button>
                        <button class="calc-btn operator" data-action="operator" data-operator="/">÷</button>
                        
                        <button class="calc-btn" data-number="7">7</button>
                        <button class="calc-btn" data-number="8">8</button>
                        <button class="calc-btn" data-number="9">9</button>
                        <button class="calc-btn operator" data-action="operator" data-operator="*">×</button>
                        
                        <button class="calc-btn" data-number="4">4</button>
                        <button class="calc-btn" data-number="5">5</button>
                        <button class="calc-btn" data-number="6">6</button>
                        <button class="calc-btn operator" data-action="operator" data-operator="-">−</button>
                        
                        <button class="calc-btn" data-number="1">1</button>
                        <button class="calc-btn" data-number="2">2</button>
                        <button class="calc-btn" data-number="3">3</button>
                        <button class="calc-btn operator" data-action="operator" data-operator="+">+</button>
                        
                        <button class="calc-btn zero" data-number="0">0</button>
                        <button class="calc-btn" data-action="decimal">.</button>
                        <button class="calc-btn equals" data-action="calculate">=</button>
                    </div>
                </div>
            `;
            
            // Bind button clicks
            const buttons = this.container.querySelectorAll('.calc-btn');
            buttons.forEach(btn => {
                btn.addEventListener('click', (e) => this.handleButtonClick(e));
            });
            
            // Bind keyboard
            document.addEventListener('keydown', (e) => this.handleKeyboard(e));
        }
        
        handleButtonClick(e) {
            SoundManager.playCalculator();
            
            const btn = e.target;
            const number = btn.dataset.number;
            const action = btn.dataset.action;
            const operator = btn.dataset.operator;
            
            if (number !== undefined) {
                this.inputNumber(number);
            } else if (action === 'operator') {
                this.handleOperator(operator);
            } else if (action === 'calculate') {
                this.calculate();
            } else if (action === 'clear') {
                this.clear();
            } else if (action === 'sign') {
                this.toggleSign();
            } else if (action === 'percent') {
                this.percent();
            } else if (action === 'decimal') {
                this.inputDecimal();
            }
            
            this.updateDisplay();
        }
        
        handleKeyboard(e) {
            const key = e.key;
            
            if (/[0-9]/.test(key)) {
                e.preventDefault();
                SoundManager.playCalculator();
                this.inputNumber(key);
            } else if (key === '.') {
                e.preventDefault();
                SoundManager.playCalculator();
                this.inputDecimal();
            } else if (key === '+' || key === '-' || key === '*' || key === '/') {
                e.preventDefault();
                SoundManager.playCalculator();
                this.handleOperator(key);
            } else if (key === 'Enter' || key === '=') {
                e.preventDefault();
                SoundManager.playCalculator();
                this.calculate();
            } else if (key === 'Escape') {
                e.preventDefault();
                SoundManager.playCalculator();
                this.clear();
            } else if (key === '%') {
                e.preventDefault();
                SoundManager.playCalculator();
                this.percent();
            }
            
            this.updateDisplay();
        }
        
        inputNumber(num) {
            if (this.waitingForSecondOperand) {
                this.displayValue = num;
                this.waitingForSecondOperand = false;
            } else {
                this.displayValue = this.displayValue === '0' ? num : this.displayValue + num;
            }
        }
        
        inputDecimal() {
            if (this.waitingForSecondOperand) {
                this.displayValue = '0.';
                this.waitingForSecondOperand = false;
            } else if (!this.displayValue.includes('.')) {
                this.displayValue += '.';
            }
        }
        
        handleOperator(nextOperator) {
            const inputValue = parseFloat(this.displayValue);
            
            if (this.operator && this.waitingForSecondOperand) {
                this.operator = nextOperator;
                return;
            }
            
            if (this.firstOperand === null) {
                this.firstOperand = inputValue;
            } else if (this.operator) {
                const result = this.performCalculation(this.operator, this.firstOperand, inputValue);
                this.displayValue = String(result);
                this.firstOperand = result;
            }
            
            this.waitingForSecondOperand = true;
            this.operator = nextOperator;
        }
        
        calculate() {
            if (!this.operator || this.waitingForSecondOperand) return;
            
            const inputValue = parseFloat(this.displayValue);
            const result = this.performCalculation(this.operator, this.firstOperand, inputValue);
            
            this.displayValue = String(result);
            this.firstOperand = null;
            this.operator = null;
            this.waitingForSecondOperand = true;
        }
        
        performCalculation(operator, first, second) {
            switch (operator) {
                case '+': return first + second;
                case '-': return first - second;
                case '*': return first * second;
                case '/': return second !== 0 ? first / second : 'Error';
                default: return second;
            }
        }
        
        clear() {
            this.displayValue = '0';
            this.firstOperand = null;
            this.waitingForSecondOperand = false;
            this.operator = null;
        }
        
        toggleSign() {
            const value = parseFloat(this.displayValue);
            this.displayValue = String(-value);
        }
        
        percent() {
            const value = parseFloat(this.displayValue);
            this.displayValue = String(value / 100);
        }
        
        updateDisplay() {
            const display = document.getElementById('calc-display');
            // Limit display length
            if (this.displayValue.length > 12) {
                display.textContent = parseFloat(this.displayValue).toExponential(6);
            } else {
                display.textContent = this.displayValue;
            }
        }
    }
    
    function open() {
        WindowManager.open('calculator', (contentEl) => {
            calculator = new CalculatorInstance(contentEl);
        });
    }
    
    return {
        open: open
    };
})();
