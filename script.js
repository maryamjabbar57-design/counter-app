// 1. HTML se elements ko select kar rahe hain (id ke through)
const countDisplay = document.getElementById("count");
const increaseBtn = document.getElementById("increaseBtn");
const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");

// 2. Counter ki value yaad rakhne ke liye ek variable
let count = 0;

// 3. Screen par number update karne wala function
function updateDisplay() {
  countDisplay.textContent = count;

  // chhota sa "pulse" animation jab number change ho
  countDisplay.classList.add("pulse");
  setTimeout(() => countDisplay.classList.remove("pulse"), 150);
}

// 4. Har button par "click" event sun rahe hain (event listener)
increaseBtn.addEventListener("click", () => {
  count++;          // count = count + 1
  updateDisplay();
});

decreaseBtn.addEventListener("click", () => {
  count--;          // count = count - 1
  updateDisplay();
});

resetBtn.addEventListener("click", () => {
  count = 0;
  updateDisplay();
});
