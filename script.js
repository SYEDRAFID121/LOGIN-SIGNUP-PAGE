const signUpBtn = document.getElementById('signUp');
const signInBtn = document.getElementById('signIn');
const container = document.getElementById('container');

signUpBtn.addEventListener('click', () => {
  container.classList.add("right-panel-active");
});

signInBtn.addEventListener('click', () => {
  container.classList.remove("right-panel-active");
});

function getUsers() {
  return JSON.parse(localStorage.getItem("users") || "[]");
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}


document.getElementById("signup-form").addEventListener("submit", function(e) {
  e.preventDefault();

  const username = document.getElementById("signup-username").value.trim();
  const email = document.getElementById("signup-email").value.trim().toLowerCase();
  const password = document.getElementById("signup-password").value;

  if (!username || !email || !password) {
    alert("Please fill all fields!");
    return;
  }

  let users = getUsers();

  if (users.some(user => user.email === email)) {
    alert("User already exists. Please login.");
    return;
  }

  users.push({ username, email, password });
  saveUsers(users);

  alert("Signup successful! Please login.");
  container.classList.remove("right-panel-active"); 
});


document.getElementById("login-form").addEventListener("submit", function(e) {
  e.preventDefault();

  const username = document.getElementById("login-username").value.trim();
  const password = document.getElementById("login-password").value;

  if (!username || !password) {
    alert("Please fill all fields!");
    return;
  }

  const users = getUsers();
  const user = users.find(user => user.username === username && user.password === password);

  if (user) {
    document.getElementById("container").style.display = "none";
    const welcome = document.getElementById("welcome-msg");
    welcome.style.display = "block";
    welcome.innerText = `🎉 Welcome, ${user.username}!`;
  } else {
    alert("Invalid credentials. Please try again.");
  }
});
