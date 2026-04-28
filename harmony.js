function signup() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
  
    let users = JSON.parse(localStorage.getItem("users")) || [];
  
    // Check if email already exists
    const userExists = users.find(user => user.email === email);
  
    if (userExists) {
      alert("Account already exists! Please sign in.");
      return;
    }
  
    users.push({ email, password });
    localStorage.setItem("users", JSON.stringify(users));
  
    alert("Signup successful!");
  }
  
  function signin() {
    alert("Redirect to Sign In page");
  }