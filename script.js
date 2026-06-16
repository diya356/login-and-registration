/* =====================================
   SHOW / HIDE PASSWORD
===================================== */

function togglePassword(inputId, icon){

    const input = document.getElementById(inputId);

    if(input.type === "password"){

        input.type = "text";
        icon.textContent = "👁";

    }else{

        input.type = "password";
        icon.textContent = "👁";

    }
}

/* =====================================
   DARK MODE
===================================== */

const themeBtn = document.getElementById("themeToggle");

if(localStorage.getItem("theme") === "light"){

    document.body.classList.add("light-mode");

    if(themeBtn){
        themeBtn.textContent = "☀";
    }
}

if(themeBtn){

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("light-mode");

        if(document.body.classList.contains("light-mode")){

            localStorage.setItem("theme","light");
            themeBtn.textContent = "☀";

        }else{

            localStorage.setItem("theme","dark");
            themeBtn.textContent = "🌙";

        }

    });

}

/* =====================================
   PASSWORD STRENGTH METER
===================================== */

const passwordInput = document.getElementById("signupPassword");

if(passwordInput){

    passwordInput.addEventListener("input", () => {

        const password = passwordInput.value;

        const fill =
        document.getElementById("strengthFill");

        const text =
        document.getElementById("strengthText");

        let strength = 0;

        if(password.length >= 6){
            strength++;
        }

        if(/[A-Z]/.test(password)){
            strength++;
        }

        if(/[0-9]/.test(password)){
            strength++;
        }

        if(/[!@#$%^&*(),.?":{}|<>]/.test(password)){
            strength++;
        }

        switch(strength){

            case 0:
            case 1:

                fill.style.width = "25%";
                fill.style.background = "#ef4444";
                text.textContent = "Weak Password";
                break;

            case 2:

                fill.style.width = "50%";
                fill.style.background = "#f59e0b";
                text.textContent = "Medium Password";
                break;

            case 3:

                fill.style.width = "75%";
                fill.style.background = "#22c55e";
                text.textContent = "Strong Password";
                break;

            case 4:

                fill.style.width = "100%";
                fill.style.background = "#06B6D4";
                text.textContent = "Very Strong Password";
                break;
        }

    });

}

/* =====================================
   SIGNUP
===================================== */

const signupForm =
document.getElementById("signupForm");

if(signupForm){

    signupForm.addEventListener("submit",(e)=>{

        e.preventDefault();

        const name =
        document.getElementById("signupName").value.trim();

        const email =
        document.getElementById("signupEmail").value.trim();

        const password =
        document.getElementById("signupPassword").value;

        if(password.length < 6){

            alert("Password must contain at least 6 characters.");
            return;
        }

        const user = {
            name,
            email,
            password
        };

        localStorage.setItem(
            "user",
            JSON.stringify(user)
        );

        alert("Account created successfully!");

        window.location.href =
        "index.html";

    });

}

/* =====================================
   LOGIN
===================================== */

const loginForm =
document.getElementById("loginForm");

if(loginForm){

    loginForm.addEventListener("submit",(e)=>{

        e.preventDefault();

        const email =
        document.getElementById("loginEmail").value.trim();

        const password =
        document.getElementById("loginPassword").value;

        const storedUser =
        JSON.parse(
            localStorage.getItem("user")
        );

        if(!storedUser){

            alert("No account found. Please sign up.");
            return;
        }

        if(
            email === storedUser.email &&
            password === storedUser.password
        ){

            localStorage.setItem(
                "loggedIn",
                "true"
            );

            alert("Login successful!");

            window.location.href =
            "dashboard.html";

        }else{

            alert("Invalid email or password.");

        }

    });

}

/* =====================================
   FORGOT PASSWORD
===================================== */

const forgotForm =
document.getElementById("forgotForm");

if(forgotForm){

    forgotForm.addEventListener("submit",(e)=>{

        e.preventDefault();

        const email =
        document.getElementById("forgotEmail").value.trim();

        const result =
        document.getElementById("recoveryResult");

        const storedUser =
        JSON.parse(
            localStorage.getItem("user")
        );

        if(
            storedUser &&
            email === storedUser.email
        ){

            result.innerHTML =
            `
            <p style="color:#06B6D4">
            Your password is:
            <strong>${storedUser.password}</strong>
            </p>
            `;

        }else{

            result.innerHTML =
            `
            <p style="color:#ef4444">
            Email not found.
            </p>
            `;

        }

    });

}

/* =====================================
   DASHBOARD
===================================== */

const welcomeUser =
document.getElementById("welcomeUser");

if(welcomeUser){

    const loggedIn =
    localStorage.getItem("loggedIn");

    if(loggedIn !== "true"){

        window.location.href =
        "index.html";

    }

    const user =
    JSON.parse(
        localStorage.getItem("user")
    );

    if(user){

        document.getElementById(
            "welcomeUser"
        ).textContent =
        `Welcome, ${user.name}`;

        document.getElementById(
            "userName"
        ).textContent =
        user.name;

        document.getElementById(
            "userEmail"
        ).textContent =
        user.email;

    }

}

/* =====================================
   LOGOUT
===================================== */

function logout(){

    localStorage.removeItem(
        "loggedIn"
    );

    alert("Logged out successfully.");

    window.location.href =
    "index.html";
}