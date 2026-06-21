// log out function

document.getElementById("log-out-btn").addEventListener("click", function () {
  window.location.href = "index.html";
});

document
  .getElementById("addMoney-btn")
  .addEventListener("click", function (event) {
    event.preventDefault();



    const bankNumber = document.getElementById("bank-account").value;
    const bankName = document.getElementById("bankName").value;
    const pin = document.getElementById("pin").value;
    const addAmount = document.getElementById("addAmount").value;

    const bankAmountEl = document.getElementById("bankAmount");

    const convertPin = Number(pin);
    const convertAddAmount = Number(addAmount);
    const convertBankAmount = Number(bankAmountEl.innerText);

    if (bankNumber.length !== 11) {
      alert("Please insert a valid number");
      return;
    }
    if (bankName == "") {
      alert("Please Select a Bank Name");
      return;
    }

    if (convertPin !== 1234) {
      alert("Please enter valid PIN");
      return;
    }

    if (!addAmount || convertAddAmount <= 0 || isNaN(convertAddAmount)) {
      alert("Please enter valid amount");
      return;
    }

    const totalAmount = convertBankAmount + convertAddAmount;

    bankAmountEl.innerText = totalAmount;

    // add transantion

    const now = new Date();

const time = now.toLocaleTimeString("en-US", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
});

    const distroySec = document.getElementById("distroy-section");

    const added = document.createElement("div");
    added.className =
      "bg-white p-4 rounded-xl flex justify-between items-center";

    added.innerHTML = `
    
    <div class="flex items-center gap-4">
            <img src="assets/opt-1.png" class="bg-slate-200 p-3 rounded-full" alt="">
            <div>
              <h1 class="text-base text-gray-600">Money Added From ${bankName}</h1>
              <p class="text-gray-400">Today ${time}</p>


            </div>
          </div>
          <img src="assets/dot.svg" alt="">`;

          distroySec.appendChild(added)
  });

