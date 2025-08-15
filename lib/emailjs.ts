import emailjs from "@emailjs/browser"

// EmailJS configuration
const EMAILJS_CONFIG = {
  serviceId: "service_ta3ymjk",
  templateId: "template_jnwmomc",
  publicKey: "QrulQOLM-t6BtHYUo", // Replace with your actual EmailJS public key
}

// Initialize EmailJS (call this once when your app starts)
export const initEmailJS = () => {
  emailjs.init(EMAILJS_CONFIG.publicKey)
}

// Send booking email
export const sendBookingEmail = async (bookingData: {
  room_type: string
  checkin_date: string
  checkout_date: string
  guest_count: string
  full_name: string
  phone: string
  email: string
  additional_wishes?: string
}) => {
  const templateParams = {
    ...bookingData,
    timestamp: new Date().toLocaleString("ru-RU"),
    to_email: "saya.thermal.resort@gmail.com",
    // Add any additional template variables your EmailJS template expects
    subject: `Новая заявка на бронирование - ${bookingData.room_type}`,
    message: `
Новая заявка на бронирование:

Тип номера: ${bookingData.room_type}
Дата заезда: ${bookingData.checkin_date}
Дата выезда: ${bookingData.checkout_date}
Количество гостей: ${bookingData.guest_count}

Контактная информация:
Имя: ${bookingData.full_name}
Телефон: ${bookingData.phone}
Email: ${bookingData.email}

Дополнительные пожелания: ${bookingData.additional_wishes || "Нет"}

Время подачи заявки: ${new Date().toLocaleString("ru-RU")}
    `,
  }

  try {
    const response = await emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, templateParams)

    console.log("Email sent successfully:", response)
    return { success: true, response }
  } catch (error) {
    console.error("EmailJS Error:", error)
    return { success: false, error }
  }
}

// Send contact form email (for future use)
export const sendContactEmail = async (contactData: {
  name: string
  email: string
  phone?: string
  message: string
}) => {
  const templateParams = {
    ...contactData,
    timestamp: new Date().toLocaleString("ru-RU"),
    to_email: "saya.thermal.resort@gmail.com",
    subject: "Новое сообщение с сайта Saya Resort",
  }

  try {
    const response = await emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, templateParams)

    return { success: true, response }
  } catch (error) {
    console.error("EmailJS Error:", error)
    return { success: false, error }
  }
}
