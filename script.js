const billInput = document.getElementById("bill");
const peopleInput = document.getElementById("people");
const customTipInput = document.getElementById("customTip");

const tipButtons = document.querySelectorAll(".tip-btn");

const tipAmountText = document.getElementById("tipAmount");
const totalAmountText = document.getElementById("totalAmount");

const resetBtn = document.getElementById("resetBtn");

const errorMessage = document.getElementById("errorMessage");
const peopleBox = document.getElementById("peopleBox");

let selectedTip = 0;

function calculate() {
  const bill = Number(billInput.value);
  const people = Number(peopleInput.value);

  if (peopleInput.value !== "" && people === 0) {
    errorMessage.style.display = "block";
    peopleBox.classList.add("error");

    tipAmountText.textContent = "$0.00";
    totalAmountText.textContent = "$0.00";
    return;
  }

  errorMessage.style.display = "none";
  peopleBox.classList.remove("error");

  if (bill > 0 && people > 0 && selectedTip > 0) {
    const tipValue = bill * (selectedTip / 100);
    const totalValue = bill + tipValue;

    const tipPerPerson = tipValue / people;
    const totalPerPerson = totalValue / people;

    tipAmountText.textContent = `$${tipPerPerson.toFixed(2)}`;
    totalAmountText.textContent = `$${totalPerPerson.toFixed(2)}`;
  } else {
    tipAmountText.textContent = "$0.00";
    totalAmountText.textContent = "$0.00";
  }
}

tipButtons.forEach((button) => {
  button.addEventListener("click", () => {
    tipButtons.forEach((btn) => btn.classList.remove("active"));

    button.classList.add("active");

    selectedTip = Number(button.dataset.tip);

    customTipInput.value = "";

    calculate();
  });
});

customTipInput.addEventListener("input", () => {
  tipButtons.forEach((btn) => btn.classList.remove("active"));

  selectedTip = Number(customTipInput.value);

  calculate();
});

billInput.addEventListener("input", calculate);
peopleInput.addEventListener("input", calculate);

resetBtn.addEventListener("click", () => {
  billInput.value = "";
  peopleInput.value = "";
  customTipInput.value = "";

  selectedTip = 0;

  tipButtons.forEach((btn) => btn.classList.remove("active"));

  tipAmountText.textContent = "$0.00";
  totalAmountText.textContent = "$0.00";

  errorMessage.style.display = "none";
  peopleBox.classList.remove("error");
});