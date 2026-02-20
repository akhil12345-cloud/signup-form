let email = document.getElementById("email");
let password = document.getElementById("password");
let button = document.getElementById("submit");
let text = document.getElementsByClassName("text");
text[0].style.color = "red";
text[1].style.color = "red";

function checkEmailValid() {
  return (
    email.value.length > 3 &&
    email.value.includes("@") &&
    email.value.includes(".")
  );
}
function checkPasswordValid() {
  return password.value.length > 8;
}
email.addEventListener("input", () => {
  if (checkEmailValid()) {
    text[0].innerHTML = " ";
  } else {
    text[0].innerHTML =
      "Make sure email is more than 3 characters and has @ and a .";
  }
  checkAllValid();
});
password.addEventListener("input", () => {
  if (checkPasswordValid()) {
    text[1].innerHTML = " ";
  } else {
    text[1].innerHTML = "sure password is more than 8 characters.";
  }
  checkAllValid();
});

function checkAllValid() {
  let existing = document.getElementById("conform");

  if (checkEmailValid() && checkPasswordValid()) {
    // Create only if it does not already exist
    if (!existing) {
      let conformationMessage = document.createElement("div");
      conformationMessage.setAttribute("id", "conform");
      conformationMessage.innerHTML = "All good to go";
      conformationMessage.style.color = " #e11d48";
      button.before(conformationMessage);
    }
  } else {
    // Remove if it exists
    if (existing) {
      existing.remove();
    }
  }
}
let form = document.getElementById("signUpForm");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (checkEmailValid() && checkPasswordValid()) {
    let result = confirm("are you sure");
    if (result) {
      alert("successfull signup");
    } else {
      email.value = "";
      password.value = "";
      checkAllValid();
      text[0].innerHTML = "";
      text[1].innerHTML = "";
    }
  }
});
