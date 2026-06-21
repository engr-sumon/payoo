document
  .getElementById("login-btn")
  .addEventListener("click", function (event) {
    event.preventDefault();

    const accountNumber = document.getElementById("account-number").value;
    const convertedNumber = Number(accountNumber);
    const pin = document.getElementById("pin").value;
    const convertedPin = Number(pin);

    if (accountNumber.length === 11) {

      if(convertedPin==1234){

       window.location.href="home.html"



      }
      else{
        alert("Please Inter Valid Password")
      }

    } else {
      alert('Please Inter Valid Number')
    }
  });
