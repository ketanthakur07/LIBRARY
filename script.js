// script.js
function loginUser(event) {
  event.preventDefault();
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (username === "library" && password === "1234") {
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid Username or Password!");
  }
}
