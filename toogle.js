document.getElementById("cash-out-section").style.display = "none";


document.getElementById("cash-out").addEventListener("click", function (event) {
  event.preventDefault();

  document.getElementById("cash-out-section").style.display = "block";
  document.getElementById("add-money-section").style.display = "none";
  document.getElementById("transection").style.display = "none";

  // add classlist

  document.getElementById("cash-out").classList.add("border-[#0874F2]","bg-[#0874F20D]");
  document.getElementById("add-money").classList.remove("border-[#0874F2]","bg-[#0874F20D]");
  document.getElementById("transaction-distory").classList.remove("border-[#0874F2]","bg-[#0874F20D]");

});



document.getElementById("add-money").addEventListener("click", function (event) {
  event.preventDefault();

  document.getElementById("cash-out-section").style.display = "none";
  document.getElementById("add-money-section").style.display = "block";
  document.getElementById("transection").style.display = "none";





  
  // add classlist

  document.getElementById("cash-out").classList.remove("border-[#0874F2]","bg-[#0874F20D]");
  document.getElementById("add-money").classList.add("border-[#0874F2]","bg-[#0874F20D]");
  document.getElementById("transaction-distory").classList.remove("border-[#0874F2]","bg-[#0874F20D]");

});


document.getElementById("withdraw-money").addEventListener('click', function(event){

  event.preventDefault();


  const bankAmount = document.getElementById("bankAmount");

    const agentNumber = document.getElementById("agent-number").value;

    const withdrawAmount = document.getElementById("withdraw-amount").value;
    const pin = document.getElementById("w-pin").value;


    const convertBankAmount = Number(bankAmount.innerText);

    const convertWithdraw=Number(withdrawAmount)

    const convertPin = Number(pin);

    if (convertBankAmount< convertWithdraw) {

       alert("Your balance is very low to withdraw");
      return;
    }


    if (agentNumber.length !== 11) {

       alert("Please insert a valid number");
      return;
    }


        if (!convertWithdraw || convertWithdraw <= 0) {
      alert("Please enter valid amount");
      return;
    }

        if (convertPin !== 1234) {
      alert("Please enter valid PIN");
      return;
    }


    const totalAmount=convertBankAmount - convertWithdraw;

    bankAmount.innerText=totalAmount



    // withdraw money distroy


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
              <h1 class="text-base text-gray-600">Cash Out from Bank</h1>
              <p class="text-gray-400">Today ${time}</p>


            </div>
          </div>
          <img src="assets/dot.svg" alt="">`;

          distroySec.appendChild(added)





})

