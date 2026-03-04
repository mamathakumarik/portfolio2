function togglePassword(id) {
    const input = document.getElementById(id);
    input.type = input.type === "password" ? "text" : "password";
}

document.getElementById("loginForm")?.addEventListener("submit", function(e){
    e.preventDefault();
    showToast("Login Successful 🎉");
});

document.getElementById("registerForm")?.addEventListener("submit", function(e){
    e.preventDefault();

    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if(password !== confirmPassword){
        document.getElementById("confirmPasswordError").innerText = "Passwords do not match!";
        return;
    }

    showToast("Registration Successful 🌟");
});

function showToast(message){
    const toast = document.createElement("div");
    toast.innerText = message;
    toast.style.position = "fixed";
    toast.style.bottom = "20px";
    toast.style.right = "20px";
    toast.style.background = "#000";
    toast.style.color = "#fff";
    toast.style.padding = "10px 20px";
    toast.style.borderRadius = "10px";
    toast.style.boxShadow = "0 0 10px rgba(0,0,0,0.5)";
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}