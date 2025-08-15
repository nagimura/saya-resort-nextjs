// JavaScript для казахской версии
let selectedRoom = ""

function openBooking(roomType = "Кез келген бөлме") {
  selectedRoom = roomType
  document.getElementById("selectedRoomType").value = roomType
  document.getElementById("bookingModal").classList.add("active")
  document.body.style.overflow = "hidden"
}

function closeBooking() {
  document.getElementById("bookingModal").classList.remove("active")
  document.body.style.overflow = "auto"
}

// Обработка формы на казахском языке
document.getElementById("bookingForm").addEventListener("submit", async function (e) {
  e.preventDefault()

  const formData = new FormData(this)
  const submitButton = this.querySelector('button[type="submit"]')

  submitButton.textContent = "Жіберілуде..."
  submitButton.disabled = true

  try {
    // Отправка через EmailJS
    const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        service_id: "service_ta3ymjk",
        template_id: "template_jnwmomc",
        user_id: "QrulQOLM-t6BtHYUo",
        template_params: {
          room_type: formData.get("room_type"),
          checkin_date: formData.get("checkin_date"),
          checkout_date: formData.get("checkout_date"),
          guest_count: formData.get("guest_count"),
          full_name: formData.get("full_name"),
          phone: formData.get("phone"),
          email: formData.get("email"),
          additional_wishes: formData.get("additional_wishes"),
          language: "kz",
        },
      }),
    })

    if (response.ok) {
      closeBooking()
      alert("Өтінім сәтті жіберілді! Біз сізбен жақын арада байланысамыз.")
    } else {
      throw new Error("Жіберу қатесі")
    }
  } catch (error) {
    alert("Өтінім жіберу қатесі. Қайта көріңіз немесе бізбен тікелей байланысыңыз: +7 (775) 502-09-86")
  } finally {
    submitButton.textContent = "Өтінім жіберу"
    submitButton.disabled = false
  }
})
