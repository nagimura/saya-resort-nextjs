# EmailJS Setup Guide for Saya Resort

## 1. EmailJS Account Setup

1. Go to [EmailJS.com](https://www.emailjs.com/) and create an account
2. Verify your email address

## 2. Email Service Configuration

Your Gmail service is already configured with ID: `service_ta3ymjk`

## 3. Email Template Configuration

Your template is configured with ID: `template_jnwmomc`

Make sure your EmailJS template includes these variables:
- `{{room_type}}` - Type of room booked
- `{{checkin_date}}` - Check-in date
- `{{checkout_date}}` - Check-out date  
- `{{guest_count}}` - Number of guests
- `{{full_name}}` - Customer's full name
- `{{phone}}` - Customer's phone number
- `{{email}}` - Customer's email
- `{{additional_wishes}}` - Additional requests
- `{{timestamp}}` - Booking submission time
- `{{message}}` - Formatted booking details

## 4. Get Your Public Key

1. Go to your EmailJS dashboard
2. Navigate to "Account" → "General"
3. Copy your "Public Key"
4. Replace `YOUR_PUBLIC_KEY` in `lib/emailjs.ts` with your actual public key

## 5. Template Example

Here's a sample template you can use in EmailJS:

**Subject:** Новая заявка на бронирование - Saya Resort

**Content:**
\`\`\`
Здравствуйте!

Получена новая заявка на бронирование в Saya Thermal Resort:

ДЕТАЛИ БРОНИРОВАНИЯ:
Тип номера: {{room_type}}
Дата заезда: {{checkin_date}}
Дата выезда: {{checkout_date}}
Количество гостей: {{guest_count}}

КОНТАКТНАЯ ИНФОРМАЦИЯ:
Имя: {{full_name}}
Телефон: {{phone}}
Email: {{email}}

ДОПОЛНИТЕЛЬНЫЕ ПОЖЕЛАНИЯ:
{{additional_wishes}}

Время подачи заявки: {{timestamp}}

---
Автоматическое уведомление с сайта Saya Resort
\`\`\`

## 6. Testing

After setup, test the booking form to ensure emails are being sent correctly.

## 7. Error Handling

The system includes comprehensive error handling:
- Form validation
- EmailJS error catching
- User-friendly error messages
- Fallback contact information

## 8. Security Notes

- Never expose your private key in client-side code
- Use EmailJS public key only
- Consider rate limiting for production use
- Monitor your EmailJS usage quota
