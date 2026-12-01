const form = document.getElementById("calculator-form");
const result = document.getElementById("result");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const first = Number(form.elements.num1.value);
  const second = Number(form.elements.num2.value);
  const operation = form.elements.operation.value;

  if (!Number.isFinite(first) || !Number.isFinite(second)) {
    result.textContent = "Enter two valid numbers.";
    return;
  }

  if (operation === "divide" && second === 0) {
    result.textContent = "Cannot divide by zero.";
    return;
  }

  let answer;
  switch (operation) {
    case "add": answer = first + second; break;
    case "subtract": answer = first - second; break;
    case "multiply": answer = first * second; break;
    case "divide": answer = first / second; break;
    default:
      result.textContent = "Choose a valid operation.";
      return;
  }

  result.textContent = Number.isFinite(answer)
    ? `Result: ${answer}`
    : "The result is outside the supported numeric range.";
});
