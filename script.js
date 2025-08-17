function payNow() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const amount = document.getElementById("amount").value * 100; // Razorpay accepts paisa

  const options = {
    key: "YOUR_RAZORPAY_KEY", // Replace with your Razorpay API key
    amount: amount,
    currency: "INR",
    name: "Your Company Name",
    description: "Payment Transaction",
    handler: function (response) {
      alert("Payment Successful! Payment ID: " + response.razorpay_payment_id);
    },
    prefill: {
      name: name,
      email: email,
    },
    theme: {
      color: "#3f51b5",
    },
  };

  const rzp = new Razorpay(options);
  rzp.open();
}
