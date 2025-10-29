let next = document.querySelector(".next")
let brand = document.querySelector(".brand")
let main = document.querySelector(".main-link")
let login = document.querySelector(".Login")
let presents = document.querySelector(".presents")
let prints = document.querySelector(".prints")
let store = document.querySelector(".store")
let about = document.querySelector(".about")
let contact = document.querySelector(".contact")

next.addEventListener("click", ()=> {
    if (brand.textContent.trim() !== "") {
       brand.textContent = "Kirro"
    }
    if (presents.textContent.trim() !== "") {
        presents.textContent = "products"
    }
    if (prints.textContent.trim() !== "") {
        prints.textContent = "connect"
    }
    if (store.textContent.trim() !== "") {
        store.textContent = "purchase"
    }
     if (about.textContent.trim() !== "") {
        about.textContent = "value"
    }
     if (contact.textContent.trim() !== "") {
        contact.textContent = "line"
    }
     if (login.textContent.trim() !== "") {
        login.textContent = "purchase"
    }
})
// now it is good practise for making website 