"use client"
import { useState } from "react"
import type React from "react"

import { X, Calendar, Users, Phone, Mail } from "lucide-react"

interface BookingFormProps {
  isOpen: boolean
  onClose: () => void
  selectedRoom: string
  language: "ru" | "kz"
}

export function BookingForm({ isOpen, onClose, selectedRoom, language }: BookingFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const t = {
    ru: {
      bookingTitle: "Бронирование номера",
      roomType: "Тип номера",
      checkinDate: "Дата заезда",
      checkoutDate: "Дата выезда",
      guestCount: "Количество гостей",
      selectGuests: "Выберите количество",
      guest1: "1 гость",
      guest2: "2 гостя",
      guest3: "3 гостя",
      guest4: "4 гостя",
      fullName: "Имя и фамилия",
      namePlaceholder: "Введите ваше имя",
      phoneNumber: "Номер телефона",
      phonePlaceholder: "+7 (___) ___-__-__",
      additionalWishes: "Дополнительные пожелания",
      wishesPlaceholder: "Укажите особые пожелания или требования...",
      cancel: "Отмена",
      sendRequest: "Отправить заявку",
      sending: "Отправляем...",
      success: "Заявка отправлена!",
      successMessage: "Мы свяжемся с вами в ближайшее время.",
      error: "Ошибка отправки. Попробуйте еще раз.",
    },
    kz: {
      bookingTitle: "Бөлме брондау",
      roomType: "Бөлме түрі",
      checkinDate: "Келу күні",
      checkoutDate: "Кету күні",
      guestCount: "Қонақтар саны",
      selectGuests: "Санын таңдаңыз",
      guest1: "1 қонақ",
      guest2: "2 қонақ",
      guest3: "3 қонақ",
      guest4: "4 қонақ",
      fullName: "Аты-жөні",
      namePlaceholder: "Атыңызды енгізіңіз",
      phoneNumber: "Телефон нөмірі",
      phonePlaceholder: "+7 (___) ___-__-__",
      additionalWishes: "Қосымша тілектер",
      wishesPlaceholder: "Ерекше тілектер немесе талаптарды көрсетіңіз...",
      cancel: "Болдырмау",
      sendRequest: "Өтінім жіберу",
      sending: "Жіберілуде...",
      success: "Өтінім жіберілді!",
      successMessage: "Біз сізбен жақын арада байланысамыз.",
      error: "Жіберу қатесі. Қайта көріңіз.",
    },
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)

    try {
      // Отправка на Formspree
      const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      })

      if (response.ok) {
        setIsSubmitted(true)
        setTimeout(() => {
          onClose()
          setIsSubmitted(false)
        }, 3000)
      } else {
        throw new Error("Form submission failed")
      }
    } catch (error) {
      console.error("Error:", error)
      alert(t[language].error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800">{t[language].bookingTitle}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {isSubmitted ? (
          <div className="p-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{t[language].success}</h3>
            <p className="text-gray-600">{t[language].successMessage}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <input type="hidden" name="_subject" value="Новая заявка на бронирование - Saya Resort" />
            <input type="hidden" name="_language" value="ru" />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t[language].roomType}</label>
              <input
                type="text"
                name="room_type"
                value={selectedRoom}
                readOnly
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-900"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{t[language].checkinDate}</label>
                <div className="relative">
                  <input
                    type="date"
                    name="checkin_date"
                    required
                    className="w-full px-3 py-2 pl-10 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#c5a059] focus:border-[#c5a059]"
                  />
                  <Calendar className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{t[language].checkoutDate}</label>
                <div className="relative">
                  <input
                    type="date"
                    name="checkout_date"
                    required
                    className="w-full px-3 py-2 pl-10 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#c5a059] focus:border-[#c5a059]"
                  />
                  <Calendar className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t[language].guestCount}</label>
              <div className="relative">
                <select
                  name="guest_count"
                  required
                  className="w-full px-3 py-2 pl-10 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#c5a059] focus:border-[#c5a059] appearance-none"
                >
                  <option value="">{t[language].selectGuests}</option>
                  <option value="1">{t[language].guest1}</option>
                  <option value="2">{t[language].guest2}</option>
                  <option value="3">{t[language].guest3}</option>
                  <option value="4">{t[language].guest4}</option>
                </select>
                <Users className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t[language].fullName}</label>
              <input
                type="text"
                name="full_name"
                required
                placeholder={t[language].namePlaceholder}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#c5a059] focus:border-[#c5a059] placeholder-gray-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t[language].phoneNumber}</label>
              <div className="relative">
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder={t[language].phonePlaceholder}
                  className="w-full px-3 py-2 pl-10 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#c5a059] focus:border-[#c5a059] placeholder-gray-400"
                />
                <Phone className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="your@email.com"
                  className="w-full px-3 py-2 pl-10 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#c5a059] focus:border-[#c5a059] placeholder-gray-400"
                />
                <Mail className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t[language].additionalWishes}</label>
              <textarea
                name="additional_wishes"
                rows={3}
                placeholder={t[language].wishesPlaceholder}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#c5a059] focus:border-[#c5a059] placeholder-gray-400 resize-none"
              ></textarea>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                disabled={isSubmitting}
              >
                {t[language].cancel}
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 px-4 py-2 bg-[#c5a059] text-white rounded-md hover:bg-[#b18f4f] transition-colors font-medium disabled:opacity-50"
              >
                {isSubmitting ? t[language].sending : t[language].sendRequest}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
