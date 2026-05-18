import './style.css'
const form = document.getElementById("form")

function handleLogin() {
    
    const username = document.getElementById("username").value
    const password = document.getElementById("password").value

    if (!username || !password) {
        alert("Complete all fields")
        return
    }

    if (username === "admin" && password === "1234") {
        window.location.href = "/main.html"
    } else {
        alert("Invalid credentials")
    }
}

form.addEventListener("submit", (event)=>{
    event.preventDefault()
    handleLogin()
})


