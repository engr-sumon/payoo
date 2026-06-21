

document.getElementById("transaction-distory").addEventListener('click', function(event){

    event.preventDefault();

  document.getElementById("cash-out-section").style.display = "none";
  document.getElementById("add-money-section").style.display = "none";
  document.getElementById("transection").style.display = "block";


  
  // add classlist

  document.getElementById("cash-out").classList.remove("border-[#0874F2]","bg-[#0874F20D]");
  document.getElementById("add-money").classList.remove("border-[#0874F2]","bg-[#0874F20D]");
  document.getElementById("transaction-distory").classList.add("border-[#0874F2]","bg-[#0874F20D]");

    
})




