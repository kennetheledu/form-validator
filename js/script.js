const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const password2 = document.getElementById("password2");
const subscribe = document.getElementById("subscribe");

// submit btn
const submitBtn = document.getElementById("submitBtn");

// error messages
const userMsg = document.getElementById("usernameError");
const emailMsg = document.getElementById("emailError");
const passMsg = document.getElementById("passwordError");
const pass2Msg = document.getElementById("cPasswordErorr");
const checkMsg = document.getElementById("checkboxError");

function validate() {
  // username check
  if (username.value == "") {
    userMsg.textContent = "You must type a username to continue.";
    userMsg.style.color = "red";
    username.style.border = "2px solid red";
  } else {
    userMsg.textContent = "Your username is available";
    userMsg.style.color = "green";
    username.style.border = "2px solid green";
  }

  // email check
  if (email.value == "") {
    emailMsg.textContent = "You must type an email to continue.";
    emailMsg.style.color = "red";
    email.style.border = "2px solid red";
  } else {
    emailMsg.textContent = "";
    email.style.border = "2px solid green";
  }

  // password check
  if (password.value == "") {
    passMsg.textContent = "You must type a password to continue.";
    passMsg.style.color = "red";
    password.style.border = "2px solid red";
  } else {
    passMsg.textContent = "";
    password.style.border = "2px solid green";
  }

  // password2 check
  if (password2.value == "") {
    pass2Msg.textContent = "You must type a password to continue.";
    pass2Msg.style.color = "red";
    password2.style.border = "2px solid red";
  } else if (password2.value !== password.value) {
    pass2Msg.textContent = "You must type the same password to continue.";
    pass2Msg.style.color = "red";
    password2.style.border = "2px solid red";
  } else {
    pass2Msg.textContent = "";
    password2.style.border = "2px solid green";
  }

  // checkbox check
  if (subscribe.checked == true) {
    checkMsg.textContent = "";
  } else {
    checkMsg.textContent = "You must subscribe to proceed.";
    checkMsg.style.color = "red";
  }
}
