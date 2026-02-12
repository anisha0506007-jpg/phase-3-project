const billInput = document.getElementById("bill-amount");
const percentInput = document.getElementById("percentage-amount");
const tipInput = document.getElementById("tip-amount");
const totalInput = document.getElementById("total-amount");
const button = document.querySelector(".btn");

button.addEventListener("click", function () {
    let bill = Number(billInput.value);
    let percent = Number(percentInput.value);

    if (bill === 0 || percent === 0) {
        alert("Please enter bill amount and tip percentage");
        return;
    }

    let tip = (bill * percent) / 100;
    let total = bill + tip;

    tipInput.value = tip.toFixed(2);
    totalInput.value = total.toFixed(2);
});
