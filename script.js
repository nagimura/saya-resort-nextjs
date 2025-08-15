// Global variables
let currentLanguage = "ru"
let selectedRoom = ""

// Multiple submission methods
const SUBMISSION_METHODS = {
  GOOGLE_SHEETS:
    "https://docs.google.com/spreadsheets/d/1z1f1iEbfqHyiABLs6BDVSRoY-E06JBbSIlMa60sMdz8/edit?gid=0#gid=0",
  FORMSPREE: "https://formspree.io/f/xdkogkpv", // Replace with your Formspree endpoint
  NETLIFY: "/", // For Netlify forms
  EMAIL_JS: "https://api.emailjs.com/api/v1.0/email/send", // EmailJS endpoint
}

// DOM elements
const bookingModal = document.getElementById("bookingModal")
const thankYouModal = document.getElementById("thankYouModal")
const videoModal = document.getElementById("videoModal")
const certificateModal = document.getElementById("certificateModal")
const bookingForm = document.getElementById("bookingForm")

// Language toggle
function toggleLanguage() {
  currentLanguage = currentLanguage === "ru" ? "kz" : "ru"
  document.getElementById("lang-text").textContent = currentLanguage.toUpperCase()
  updateLanguage()
}

function updateLanguage() {
  console.log("Language changed to:", currentLanguage)
}

// Mobile menu toggle
function toggleMobileMenu() {
  const nav = document.querySelector(".nav")
  nav.classList.toggle("mobile-active")
}

// Booking modal functions
function openBooking(roomType = "Любой номер") {
  selectedRoom = roomType
  document.getElementById("selectedRoomType").value = roomType
  bookingModal.classList.add("active")
  document.body.style.overflow = "hidden"
}

function closeBooking() {
  bookingModal.classList.remove("active")
  document.body.style.overflow = "auto"
  bookingForm.reset()
}

// Thank you modal functions
function openThankYou() {
  thankYouModal.classList.add("active")
  document.body.style.overflow = "hidden"
}

function closeThankYou() {
  thankYouModal.classList.remove("active")
  document.body.style.overflow = "auto"
}

// Video modal functions
function openVideo() {
  const videoFrame = document.getElementById("videoFrame")
  videoFrame.src = "https://www.youtube.com/embed/cYi9vyySLb8?autoplay=1"
  videoModal.classList.add("active")
  document.body.style.overflow = "hidden"
}

function closeVideo() {
  const videoFrame = document.getElementById("videoFrame")
  videoFrame.src = ""
  videoModal.classList.remove("active")
  document.body.style.overflow = "auto"
}

// Certificate modal functions
function openCertificate(imageSrc) {
  const certificateImage = document.getElementById("certificateImage")
  certificateImage.src = imageSrc
  certificateModal.classList.add("active")
  document.body.style.overflow = "hidden"
}

function closeCertificate() {
  certificateModal.classList.remove("active")
  document.body.style.overflow = "auto"
}

// Method 1: Google Sheets submission
async function submitToGoogleSheets(formData) {
  try {
    console.log("Trying Google Sheets submission...")

    const response = await fetch(SUBMISSION_METHODS.GOOGLE_SHEETS, {
      method: "POST",
      body: formData,
      mode: "no-cors",
    })

    console.log("Google Sheets submission completed")
    return { success: true, method: "Google Sheets" }
  } catch (error) {
    console.error("Google Sheets submission failed:", error)
    return { success: false, error: error.message }
  }
}

// Method 2: Formspree submission
async function submitToFormspree(formData) {
  try {
    console.log("Trying Formspree submission...")

    const response = await fetch(SUBMISSION_METHODS.FORMSPREE, {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    })

    if (response.ok) {
      console.log("Formspree submission successful")
      return { success: true, method: "Formspree" }
    } else {
      throw new Error(`Formspree error: ${response.status}`)
    }
  } catch (error) {
    console.error("Formspree submission failed:", error)
    return { success: false, error: error.message }
  }
}

// Method 3: EmailJS submission
async function submitToEmailJS(data) {
  try {
    console.log("Trying EmailJS submission...")

    const emailData = {
      service_id: "YOUR_SERVICE_ID", // Replace with your EmailJS service ID
      template_id: "YOUR_TEMPLATE_ID", // Replace with your EmailJS template ID
      user_id: "YOUR_USER_ID", // Replace with your EmailJS user ID
      template_params: {
        to_email: "saya.thermal.resort@gmail.com",
        from_name: data.full_name,
        from_email: data.email,
        phone: data.phone,
        room_type: data.room_type,
        checkin_date: data.checkin_date,
        checkout_date: data.checkout_date,
        guest_count: data.guest_count,
        additional_wishes: data.additional_wishes,
        timestamp: new Date().toLocaleString("ru-RU"),
      },
    }

    const response = await fetch(SUBMISSION_METHODS.EMAIL_JS, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(emailData),
    })

    if (response.ok) {
      console.log("EmailJS submission successful")
      return { success: true, method: "EmailJS" }
    } else {
      throw new Error(`EmailJS error: ${response.status}`)
    }
  } catch (error) {
    console.error("EmailJS submission failed:", error)
    return { success: false, error: error.message }
  }
}

// Method 4: Local storage backup
function saveToLocalStorage(data) {
  try {
    const submissions = JSON.parse(localStorage.getItem("saya_submissions") || "[]")
    submissions.push({
      ...data,
      timestamp: new Date().toISOString(),
      id: Date.now(),
    })
    localStorage.setItem("saya_submissions", JSON.stringify(submissions))
    console.log("Data saved to local storage as backup")
    return { success: true, method: "Local Storage" }
  } catch (error) {
    console.error("Local storage save failed:", error)
    return { success: false, error: error.message }
  }
}

// Enhanced form submission with multiple fallback methods
bookingForm.addEventListener("submit", async function (e) {
  e.preventDefault()

  const submitButton = this.querySelector('button[type="submit"]')
  const originalText = submitButton.textContent

  // Show loading state
  submitButton.textContent = "Отправляем..."
  submitButton.disabled = true

  try {
    const formData = new FormData(this)

    // Convert FormData to regular object for some methods
    const data = {}
    for (const [key, value] of formData.entries()) {
      data[key] = value
    }

    // Add timestamp
    data.timestamp = new Date().toLocaleString("ru-RU")

    console.log("Form data:", data)

    // Try multiple submission methods
    const methods = [
      () => submitToGoogleSheets(formData),
      () => submitToFormspree(formData),
      () => submitToEmailJS(data),
    ]

    let successfulSubmission = false
    let lastError = null

    // Try each method
    for (const method of methods) {
      try {
        const result = await method()
        if (result.success) {
          console.log(`Submission successful via ${result.method}`)
          successfulSubmission = true
          break
        } else {
          lastError = result.error
        }
      } catch (error) {
        console.error("Method failed:", error)
        lastError = error.message
      }
    }

    // Always save to local storage as backup
    saveToLocalStorage(data)

    if (successfulSubmission) {
      // Close booking modal and show thank you modal
      closeBooking()
      openThankYou()

      // Send notification to WhatsApp (optional)
      setTimeout(() => {
        const message = `Новая заявка на бронирование:\n\nИмя: ${data.full_name}\nТелефон: ${data.phone}\nНомер: ${data.room_type}\nДаты: ${data.checkin_date} - ${data.checkout_date}`
        const whatsappUrl = `https://wa.me/77755020986?text=${encodeURIComponent(message)}`
        console.log("WhatsApp notification URL:", whatsappUrl)
      }, 1000)
    } else {
      // Show error but mention that data is saved locally
      alert(
        `Возникла проблема с отправкой заявки через интернет, но ваши данные сохранены локально. Пожалуйста, свяжитесь с нами напрямую:\n\n📞 +7 (775) 502-09-86\n📧 saya.thermal.resort@gmail.com\n\nИли попробуйте отправить заявку позже.`,
      )
    }
  } catch (error) {
    console.error("All submission methods failed:", error)
    alert(
      "Ошибка отправки заявки. Пожалуйста, свяжитесь с нами напрямую:\n\n📞 +7 (775) 502-09-86\n📧 saya.thermal.resort@gmail.com",
    )
  } finally {
    // Reset button state
    submitButton.textContent = originalText
    submitButton.disabled = false
  }
})

// Function to retrieve saved submissions (for admin use)
function getSavedSubmissions() {
  const submissions = JSON.parse(localStorage.getItem("saya_submissions") || "[]")
  console.log("Saved submissions:", submissions)
  return submissions
}

// Function to export saved submissions
function exportSubmissions() {
  const submissions = getSavedSubmissions()
  const csvContent =
    "data:text/csv;charset=utf-8," +
    "Дата,Имя,Телефон,Email,Тип номера,Заезд,Выезд,Гости,Пожелания\n" +
    submissions
      .map(
        (s) =>
          `"${s.timestamp}","${s.full_name}","${s.phone}","${s.email}","${s.room_type}","${s.checkin_date}","${s.checkout_date}","${s.guest_count}","${s.additional_wishes || ""}"`,
      )
      .join("\n")

  const encodedUri = encodeURI(csvContent)
  const link = document.createElement("a")
  link.setAttribute("href", encodedUri)
  link.setAttribute("download", `saya_submissions_${new Date().toISOString().split("T")[0]}.csv`)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

// Close modals when clicking outside
window.addEventListener("click", (e) => {
  if (e.target === bookingModal) {
    closeBooking()
  }
  if (e.target === thankYouModal) {
    closeThankYou()
  }
  if (e.target === videoModal) {
    closeVideo()
  }
  if (e.target === certificateModal) {
    closeCertificate()
  }
})

// Close modals with Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeBooking()
    closeThankYou()
    closeVideo()
    closeCertificate()
  }
})

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      const headerHeight = document.querySelector(".header").offsetHeight
      const targetPosition = target.offsetTop - headerHeight

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      })
    }
  })
})

// Header scroll effect
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header")
  if (window.scrollY > 100) {
    header.style.background = "rgba(255, 255, 255, 0.98)"
  } else {
    header.style.background = "rgba(255, 255, 255, 0.95)"
  }
})

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("fade-in-up")
    }
  })
}, observerOptions)

// Observe elements for animation
document.addEventListener("DOMContentLoaded", () => {
  const animatedElements = document.querySelectorAll(".room-card, .review-card, .service-item")
  animatedElements.forEach((el) => observer.observe(el))
})

// Phone number formatting
function formatPhoneNumber(input) {
  const value = input.value.replace(/\D/g, "")
  const formattedValue = value.replace(/(\d{1})(\d{3})(\d{3})(\d{2})(\d{2})/, "+$1 ($2) $3-$4-$5")
  input.value = formattedValue
}

// Add phone formatting to phone inputs
document.addEventListener("DOMContentLoaded", () => {
  const phoneInputs = document.querySelectorAll('input[type="tel"]')
  phoneInputs.forEach((input) => {
    input.addEventListener("input", function () {
      formatPhoneNumber(this)
    })
  })
})

// Set minimum date for booking form
document.addEventListener("DOMContentLoaded", () => {
  const dateInputs = document.querySelectorAll('input[type="date"]')
  const today = new Date().toISOString().split("T")[0]

  dateInputs.forEach((input) => {
    input.min = today
  })

  // Set default dates
  if (dateInputs.length >= 2) {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    const dayAfter = new Date()
    dayAfter.setDate(dayAfter.getDate() + 2)

    dateInputs[0].value = tomorrow.toISOString().split("T")[0]
    dateInputs[1].value = dayAfter.toISOString().split("T")[0]
  }
})

// Lazy loading for images
document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll("img[data-src]")

  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target
        img.src = img.dataset.src
        img.classList.remove("lazy")
        imageObserver.unobserve(img)
      }
    })
  })

  images.forEach((img) => imageObserver.observe(img))
})

// Error handling for images
document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll("img")

  images.forEach((img) => {
    img.addEventListener("error", function () {
      this.style.display = "none"
      console.log("Image failed to load:", this.src)
    })
  })
})

// Test all submission methods
function testAllSubmissionMethods() {
  console.log("Testing all submission methods...")

  const testData = {
    room_type: "Тест",
    checkin_date: "2025-01-15",
    checkout_date: "2025-01-16",
    guest_count: "2",
    full_name: "Тестовая заявка",
    phone: "+7 (777) 123-45-67",
    email: "test@example.com",
    additional_wishes: "Тестовое сообщение",
  }

  const testFormData = new FormData()
  Object.keys(testData).forEach((key) => {
    testFormData.append(key, testData[key])
  })

  // Test Google Sheets
  submitToGoogleSheets(testFormData)

  // Test Formspree
  submitToFormspree(testFormData)

  // Test Local Storage
  saveToLocalStorage(testData)
}

console.log("Saya Resort website loaded successfully!")
console.log("Multiple submission methods configured")
console.log("Available admin functions: getSavedSubmissions(), exportSubmissions(), testAllSubmissionMethods()")

// Uncomment to test all methods on page load
// testAllSubmissionMethods()
