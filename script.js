// script.js
function loginUser(event) {
  event.preventDefault();
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (username === "Student" && password === "24mic7082") {
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid Username or Password!");
  }
}

