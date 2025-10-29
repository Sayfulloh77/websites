/*let next = document.querySelector(".next")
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
})*/
// now it is good practise for making website 




let next = document.querySelector(".next");
let brand = document.querySelector(".brand");
let presents = document.querySelector(".presents");
let prints = document.querySelector(".prints");
let store = document.querySelector(".store");
let about = document.querySelector(".about");
let contact = document.querySelector(".contact");
let login = document.querySelector(".Login");

let clicked = false; // to remember which state we are in

next.addEventListener("click", () => {
  if (!clicked) {
    // 🟢 first click — change to new words
    brand.textContent = "Kirro";
    presents.textContent = "Products";
    prints.textContent = "Connect";
    store.textContent = "Purchase";
    about.textContent = "Value";
    contact.textContent = "Line";
    login.textContent = "Purchase";
    clicked = true; // remember we changed it
  } else {
    // 🔵 second click — go back to original
    brand.textContent = "Mirro";
    presents.textContent = "Presets";
    prints.textContent = "Prints";
    store.textContent = "Store";
    about.textContent = "About";
    contact.textContent = "Contact";
    login.textContent = "Login";
    clicked = false; // reset it
  }
});
