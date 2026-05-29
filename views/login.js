import { navigate } from '../router.js'

export function renderLogin() {
    const app = document.getElementById("app")
    app.innerHTML = `
        <main class="w-full h-screen flex flex-row justify-around gap-5">
            <section class="hidden md:flex justify-start items-center">
                <img src="Assets/cookie.jpg" alt="loginphoto" class="h-screen">
            </section>
            <section>
                <div class="flex justify-center items-center h-full">
                    <form id="form" class="flex flex-col w-90 justify-center items-center gap-5">
                        <h1 class="font-extrabold">Welcome back to Sweet Crumbs 🍪</h1>
                        <span class="opacity-50 text-center italic">Craving something tasty? <br> Login to see delicious meals</span>
                        <div class="relative w-full">
                            <input type="text" id="username" class="border border-gray-300 px-2.5 pb-2.5 pt-5 rounded-lg w-full text-sm appearance-none focus:outline-none focus:border-pink-400 peer" placeholder=" "/>
                            <label for="username" class="text-gray-500 absolute text-sm duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] start-2.5 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4">Username</label>
                        </div>
                        <div class="relative w-full">
                            <input type="password" id="password" class="border border-gray-300 px-2.5 pb-2.5 pt-5 rounded-lg w-full text-sm appearance-none focus:outline-none focus:border-pink-400 peer" placeholder=" "/>
                            <label for="password" class="text-gray-500 absolute text-sm duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] start-2.5 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4">Password</label>
                        </div>
                        <button type="submit" id="loginbtn" class="py-2 bg-pink-400 px-9 rounded-full text-white hover:bg-pink-300">Log in</button>
                    </form>
                </div>
            </section>
        </main>
    `

    document.getElementById("form").addEventListener("submit", (e) => {
        e.preventDefault()
        const username = document.getElementById("username").value
        const password = document.getElementById("password").value

        if (!username || !password) return alert("Complete all fields")

        if (username === "admin" && password === "1234") {
            navigate("/main")
        } else {
            alert("Invalid credentials")
        }
    })
}
