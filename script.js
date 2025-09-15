const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const loginBtn = document.getElementById("loginBtn");
const registerBtn = document.getElementById("registerBtn");
const loginErrorDiv = document.getElementById("loginError");
const registerErrorDiv = document.getElementById("registerError");

function setTab(tab){
    switch (tab) {
        case "login":
            registerForm.style.display = "none";
            loginForm.style.display = "block";
            break;
        default:
            registerForm.style.display = "block";
            loginForm.style.display = "none";    
            break;
    }
}

function validateLogin() {
    const messages = [];

    const formData = new FormData(loginForm);
    const email = formData.get("email");
    const password = formData.get("password");

    if (!email || !password) {
        messages.push("Minden mező kitöltése kötelező.");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        messages.push("Az email cím nem érvényes.");
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(password)) {
        messages.push("A jelszónak legalább 8 karakter hosszúnak kell lennie, és tartalmaznia kell legalább egy nagybetűt, egy kisbetűt, egy számot és egy speciális karaktert.");
    }

    if (messages.length > 0) {
        const errors =  messages.join("\n");
        loginErrorDiv.innerText = errors;
    } else {
        alert("Sikeres bejelentkezés!");
        loginForm.reset();
        loginErrorDiv.innerText = "";
    }
}

function validateRegister(){
    const messages = [];

    const formData = new FormData(registerForm);
    const email = formData.get("email");
    const password = formData.get("password");
    const passwordAgain = formData.get("passwordAgain");

    if(!email || !password || !passwordAgain){
        messages.push("Minden mező kitöltése kötelező.");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        messages.push("Az email cím nem érvényes.");
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(password)) {
        messages.push("A jelszónak legalább 8 karakter hosszúnak kell lennie, és tartalmaznia kell legalább egy nagybetűt, egy kisbetűt, egy számot és egy speciális karaktert.");
    }

    if(password != passwordAgain){
        messages.push("A két jelszó nem egyezik.");
    }

    if (messages.length > 0) {;
        const errors =  messages.join("\n");
        registerErrorDiv.innerText = errors;
    } else {
        alert("Sikeres regisztráció!");
        registerForm.reset();
        registerErrorDiv.innerText = "";
    }
}

document.addEventListener("DOMContentLoaded", ()=>{
    setTab("login");
})

loginBtn.addEventListener("click", (e)=> {
    setTab("login")
});
registerBtn.addEventListener("click", (e)=> {
    setTab("register")
});
loginForm.addEventListener("submit",(e)=>{
    e.preventDefault();
    validateLogin();
})
registerForm.addEventListener("submit",(e)=>{
    e.preventDefault(e);
    validateRegister();
})