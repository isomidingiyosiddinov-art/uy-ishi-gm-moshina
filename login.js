const username = document.getElementById("username")
const password = document.getElementById("password")
const btn = document.getElementById("btn")

const openbtn = document.getElementById("open")
const clouse = document.getElementById("clouse")

const users = [
    {
        name: "isomiddin",
        password: "0106",
    },
    {
        name: "odil maymun",
        password: "odil disko",
    },
    {
        name: "rolton",
        password: "karom",
    }
]

openbtn.addEventListener("click", () => {
    if (password.type == "password") {
        password.type = "text"
        openbtn.classList.add("hidden")
        clouse.classList.remove("hidden")
    }
})

clouse.addEventListener("click", () => {
    if (password.type == "text") {
        password.type = "password"
        openbtn.classList.remove("hidden")
        clouse.classList.add("hidden")
    }
})

btn.addEventListener("click", () => {

    const filterUser = users.find(item =>
        item.name == username.value &&
        item.password == password.value
    )

    if (filterUser) {

        localStorage.setItem("userName", filterUser.name)
        localStorage.setItem("userImg", filterUser.img || "")

        window.location.href = "home.html"

    } else {

        alert("Siz parol yoki ID ni noto'g'ri yozdingiz!")

    }

})