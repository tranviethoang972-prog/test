
function showLogin() {
    hideAll();
    document.getElementById("loginForm").style.display = "block";
}

function showRegister() {
    hideAll();
    document.getElementById("registerForm").style.display = "block";
}

function hideAll() {
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("registerForm").style.display = "none";
}

let accounts = [
    {username: "admin", password: "123"},
    {username: "habinbo", password: "456"}
];
let savedAccounts = JSON.parse(localStorage.getItem("accounts")) || [];
accounts = accounts .concat(savedAccounts);
function login() {
    let user = document.getElementById("loginUser").value;
    let pass = document.getElementById("loginPass").value;

    let found = accounts.find(acc => acc.username === user && acc.password === pass);

    if (found) {
        document.getElementById("welcometext").innerHTML = `Xin chào bạn ${user}`;
        document.getElementById("authbutton").style.display = "none";
        document.getElementById("logoutBtn").style.display = "inline-block";
        hideAll();
    } else {
        alert("Sai tài khoản hoặc mật khẩu");
    }
}
