function checkPassword() {
  let pass = document.getElementById("password").value;

  if (pass === "dinchu") {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("mainPage").classList.remove("hidden");
  } else {
    alert("Wrong password 😢 Try again!");
  }
}