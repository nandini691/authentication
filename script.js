const loginBtn = document.getElementById("loginBtn");
const registerBtn = document.getElementById("registerBtn");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const loginMessage = document.getElementById("loginMessage");
const registerMessage = document.getElementById("registerMessage");

/* Toggle Forms */
loginBtn.addEventListener("click", () => {
    loginForm.classList.add("activeForm");
    registerForm.classList.remove("activeForm");
    loginBtn.classList.add("active");
    registerBtn.classList.remove("active");
});

registerBtn.addEventListener("click", () => {
    registerForm.classList.add("activeForm");
    loginForm.classList.remove("activeForm");
    registerBtn.classList.add("active");
    loginBtn.classList.remove("active");
});

/* Register Validation */
registerForm.addEventListener("submit", (e)=>{
    e.preventDefault();

    const inputs = registerForm.querySelectorAll("input");
    const password = inputs[2].value;

    if(password.length < 6){
        registerMessage.style.color = "red";
        registerMessage.innerText = "Password must be at least 6 characters!";
    }else{
        registerMessage.style.color = "green";
        registerMessage.innerText = "Registered Successfully!";
    }
});

/* Login Validation */
loginForm.addEventListener("submit", (e)=>{
    e.preventDefault();

    loginMessage.style.color = "green";
    loginMessage.innerText = "Login Successful!";
});
