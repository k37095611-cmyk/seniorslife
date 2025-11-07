// DOM Elements
const popup = document.getElementById("popupOverlay")
const popupClose = document.getElementById("popupClose")
const cards = document.querySelectorAll(".card")
const cardModal = document.getElementById("cardModal")
const modalClose = document.getElementById("modalClose")
const menuToggle = document.getElementById("menuToggle")
const nav = document.querySelector(".nav")

// Sign-In Popup - Appears after 5 seconds
setTimeout(() => {
  popup.classList.add("show")
}, 5000)

// Close sign-in popup
popupClose.addEventListener("click", () => {
  window.location.href = "signin.html"
})

// Clicking on overlay redirects to sign-in
popup.addEventListener("click", (e) => {
  if (e.target === popup) {
    window.location.href = "signin.html"
  }
})

// Prevent closing when clicking inside the popup
document.querySelector(".popup-signin").addEventListener("click", (e) => {
  e.stopPropagation()
})

// Card Click - Opens Card Detail Modal
cards.forEach((card) => {
  card.addEventListener("click", () => {
    const title = card.querySelector("h3").textContent
    const category = card.dataset.category
    const content = card.querySelector("p").textContent
    const date = card.querySelector(".card-date").textContent

    document.getElementById("modalTitle").textContent = title
    document.getElementById("modalCategory").textContent = category
    document.getElementById("modalContent").textContent = content
    document.getElementById("modalDate").textContent = date

    cardModal.classList.add("active")
    document.body.style.overflow = "hidden"
  })
})

// Close Card Modal
modalClose.addEventListener("click", () => {
  cardModal.classList.remove("active")
  document.body.style.overflow = "auto"
})

// Close modal when clicking overlay
cardModal.addEventListener("click", (e) => {
  if (e.target === cardModal) {
    cardModal.classList.remove("active")
    document.body.style.overflow = "auto"
  }
})

// Close modal with Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && cardModal.classList.contains("active")) {
    cardModal.classList.remove("active")
    document.body.style.overflow = "auto"
  }
})

// Mobile Menu Toggle
menuToggle.addEventListener("click", () => {
  nav.classList.toggle("active")
})

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav-list a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("active")
  })
})
