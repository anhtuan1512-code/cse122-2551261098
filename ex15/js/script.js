// Phân tích biểu thức toán học theo thứ tự ưu tiên, không thực thi mã JavaScript.
function evaluateExpression(expression) {
    const input = expression.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-");
    const tokens = [];
    let position = 0;

    while (position < input.length) {
        const remaining = input.slice(position);
        const character = input[position];

        if (/\s/.test(character)) {
            position += 1;
            continue;
        }

        if (/[\d.]/.test(character)) {
            const match = remaining.match(/^(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/i);
            if (!match) {
                throw new Error("Biểu thức không hợp lệ");
            }

            const number = Number(match[0]);
            if (!isFinite(number)) {
                throw new Error("Số quá lớn");
            }

            tokens.push({ type: "number", value: number });
            position += match[0].length;
            continue;
        }

        if ("+-*/%()".indexOf(character) !== -1) {
            tokens.push({ type: character });
            position += 1;
            continue;
        }

        throw new Error("Biểu thức không hợp lệ");
    }

    let index = 0;

    function parsePrimary() {
        const token = tokens[index];

        if (token && token.type === "number") {
            index += 1;
            return token.value;
        }

        if (token && token.type === "(") {
            index += 1;
            const value = parseAddition();
            if (!tokens[index] || tokens[index].type !== ")") {
                throw new Error("Thiếu dấu ngoặc đóng");
            }
            index += 1;
            return value;
        }

        throw new Error("Biểu thức không hợp lệ");
    }

    function parseUnary() {
        const operator = tokens[index] && tokens[index].type;
        if (operator === "+" || operator === "-") {
            index += 1;
            const value = parseUnary();
            return operator === "-" ? -value : value;
        }
        return parsePrimary();
    }

    function parseMultiplication() {
        let value = parseUnary();

        while (["*", "/", "%"].indexOf(tokens[index] && tokens[index].type) !== -1) {
            const operator = tokens[index].type;
            index += 1;
            const operand = parseUnary();

            if ((operator === "/" || operator === "%") && operand === 0) {
                throw new Error("Không thể chia cho 0");
            }

            if (operator === "*") {
                value *= operand;
            } else if (operator === "/") {
                value /= operand;
            } else {
                value %= operand;
            }

            if (!isFinite(value)) {
                throw new Error("Kết quả quá lớn");
            }
        }

        return value;
    }

    function parseAddition() {
        let value = parseMultiplication();

        while (["+", "-"].indexOf(tokens[index] && tokens[index].type) !== -1) {
            const operator = tokens[index].type;
            index += 1;
            const operand = parseMultiplication();
            value = operator === "+" ? value + operand : value - operand;

            if (!isFinite(value)) {
                throw new Error("Kết quả quá lớn");
            }
        }

        return value;
    }

    const result = parseAddition();
    if (index !== tokens.length) {
        throw new Error("Biểu thức không hợp lệ");
    }
    return result;
}

function formatResult(value) {
    if (value === 0) {
        return "0";
    }
    return Number(value.toPrecision(12)).toString();
}

if (typeof document !== "undefined") {
    const calculator = document.querySelector(".may-tinh");

    if (calculator) {
        const expressionDisplay = calculator.querySelector(".phep-tinh");
        const resultDisplay = calculator.querySelector(".ket-qua");
        const maxLength = 200;
        let expression = "";
        let lastValue = null;
        let justEvaluated = false;

        function showResult(text, error = false, description = "") {
            resultDisplay.textContent = text;
            resultDisplay.classList.toggle("is-error", error);
            resultDisplay.setAttribute("aria-label", error ? `Lỗi: ${description}` : `Kết quả: ${text}`);
        }

        function animateResult() {
            resultDisplay.classList.remove("is-updated");
            void resultDisplay.offsetWidth;
            resultDisplay.classList.add("is-updated");
        }

        function updatePreview() {
            expressionDisplay.textContent = expression || "0";
            if (!expression) {
                showResult("0");
                return;
            }

            try {
                showResult(formatResult(evaluateExpression(expression)));
            } catch (error) {
                showResult("…");
            }
        }

        function append(value) {
            if (!/^[0-9.+\-−×÷%()]$/.test(value)) {
                return;
            }

            if (justEvaluated) {
                expression = /[0-9.(]/.test(value) ? "" : formatResult(lastValue);
                justEvaluated = false;
            }

            if (value === ".") {
                const currentNumber = expression.match(/(?:^|[+\-−×÷%()])(\d*\.?\d*)$/);
                const numberPart = currentNumber ? currentNumber[1] : "";
                if (numberPart.indexOf(".") !== -1) {
                    return;
                }
                if (numberPart === "") {
                    value = "0.";
                }
            }

            if (expression.length + value.length > maxLength) {
                showResult("Lỗi", true, "Biểu thức quá dài");
                return;
            }

            expression += value;
            updatePreview();
        }

        function calculate() {
            if (!expression) {
                return;
            }

            try {
                lastValue = evaluateExpression(expression);
                showResult(formatResult(lastValue));
                animateResult();
                justEvaluated = true;
            } catch (error) {
                lastValue = null;
                justEvaluated = false;
                showResult("Lỗi", true, error.message);
                animateResult();
            }
        }

        function clear() {
            expression = "";
            lastValue = null;
            justEvaluated = false;
            updatePreview();
        }

        function backspace() {
            expression = expression.slice(0, -1);
            lastValue = null;
            justEvaluated = false;
            updatePreview();
        }

        calculator.addEventListener("click", function (event) {
            const button = event.target.closest("button");
            if (!button || !calculator.contains(button)) {
                return;
            }

            if (button.dataset.action === "clear") {
                clear();
            } else if (button.dataset.action === "equals") {
                calculate();
            } else if (button.dataset.value) {
                append(button.dataset.value);
            }
        });

        document.addEventListener("keydown", function (event) {
            const target = event.target;
            if (event.altKey || event.ctrlKey || event.metaKey ||
                (target && target.isContentEditable) ||
                ["INPUT", "TEXTAREA", "SELECT"].indexOf(target && target.tagName) !== -1) {
                return;
            }

            if (event.key === "Enter" || event.key === "=") {
                event.preventDefault();
                calculate();
            } else if (event.key === "Escape" || event.key.toLowerCase() === "c") {
                event.preventDefault();
                clear();
            } else if (event.key === "Backspace") {
                event.preventDefault();
                backspace();
            } else {
                const value = event.key === "*" ? "×" : event.key === "/" ? "÷" : event.key;
                if (/^[0-9.+\-−×÷%()]$/.test(value)) {
                    event.preventDefault();
                    append(value);
                }
            }
        });

        updatePreview();
    }
}
