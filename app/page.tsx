"use client"
import { useState, useEffect } from "react"
import type React from "react"

import {
  Phone,
  X,
  PlayCircle,
  ChevronDown,
  MapPin,
  Mail,
  Instagram,
  Bus,
  Clock,
  Calendar,
  Users,
  Star,
  Wifi,
  Utensils,
  BedDouble,
  Sparkles,
  HeartPulse,
  Droplets,
  Stethoscope,
  Paintbrush,
  Monitor,
  AirVent,
  Globe,
} from "lucide-react"

// Add these imports at the top
import { initEmailJS, sendBookingEmail } from "../lib/emailjs"

// Translations object
const translations = {
  ru: {
    // Header
    bookButton: "ЗАБРОНИРОВАТЬ",
    callbackText: "Заказать обратный звонок",

    // Navigation
    about: "О нас",
    rooms: "Номера",
    treatment: "Лечение",
    gallery: "Галерея",
    contacts: "Контакты",

    // Hero section
    heroTitle: "SAYA THERMAL RESORT",
    heroSubtitle: "Отдохните в природном лечебном источнике Актау",
    watchVideo: "Смотреть видео",
    whatsapp: "Написать в WhatsApp",
    checkin: "Заезд",
    checkout: "Выезд",
    guests: "Гости",
    guestsPlaceholder: "2 взрослых, 0 детей",
    bookRoom: "БРОНИРОВАТЬ НОМЕР",

    // Booking modal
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

    // About section
    aboutTitle: "О нас",
    aboutText1:
      "Дом отдыха Сая предлагает уникальный опыт оздоровления и релаксации на берегу Каспийского моря. Наши термальные источники с температурой 47°C работают круглый год, предоставляя идеальные условия для восстановления после операций и укрепления здоровья.",
    aboutText2:
      "Минеральные воды помогают при заболеваниях кожи, печени, сердца и почек. Уже за 5–7 дней вы почувствуете значительное улучшение самочувствия.",
    thermalWaterTitle: "ТЕРМАЛЬНАЯ МИНЕРАЛЬНАЯ ВОДА",
    waterDepth: "Добывается из глубины 983 метров",
    composition: "Состав:",
    compositionText: "Йод, Магний, Натрий, Калий, Кальций, Селен и еще более 30 элементов Менделеева",
    drinkingIndications: "Показания для питьевого применения:",
    externalIndications: "Показания для наружного применения:",
    provenByScientists: "Лечебные свойства нашей воды доказаны учёными",

    // Rooms section
    roomsTitle: "Наши номера",
    roomsSubtitle: "Выберите идеальный вариант для вашего отдыха и оздоровления.",
    allRoomsInclude: "Все номера включают:",
    wifi: "Wi-Fi",
    meals: "4-разовое питание",
    cleaning: "Ежедневная уборка",
    springAccess: "Доступ к источникам",
    doctorConsult: "Консультация врача",
    medicalProcedures: "Медицинские процедуры",
    separateBeds: "2 раздельные кровати",
    bathroom: "Санузел",
    tv: "Телевизор",
    aircon: "Кондиционер",

    // Room types
    simpleRoom: "Простой номер",
    simpleRoomPrice: "27 000 ₸",
    simpleRoomDesc: "Одно место в 2х местном номере, базовые удобства.",
    standardRoom: "Стандарт номер",
    standardRoomPrice: "60 000 ₸",
    standardRoomDesc: "До 2 гостей, просторный санузел, отдельная спальня и кровать.",
    vipRoom: "VIP номер",
    vipRoomPrice: "70 000 ₸",
    vipRoomDesc: "Улучшенный номер, панорамный вид, халаты, мини-бар.",
    perDay: "/ сутки",
    popular: "Популярный",
    book: "Забронировать",

    // Room features
    comfortableBed: "Комфортная кровать",
    bathroomRoom: "Ванная комната",
    television: "Телевизор",
    twoRooms: "Две комнаты",
    additionalSofa: "Дополнительный диван",
    spaciousBathroom: "Просторная ванная",
    suitableForChildren: "Подходит для детей",
    panoramicSeaView: "Панорамный вид на море",
    robesSlippers: "Халаты и тапочки",
    filledMinibar: "Заполненный мини-бар",
    coffeeMachine: "Кофемашина",

    // Spa section
    spaTitle: "Спа и лечение",
    spaText1:
      "Наш спа-центр предлагает широкий спектр оздоровительных и расслабляющих процедур. Термальные ванны с минеральной водой температурой 47°C способствуют улучшению кровообращения, снятию стресса и общему оздоровлению организма.",
    spaText2:
      "Профессиональные терапевты проводят массажи, обертывания и другие процедуры, направленные на восстановление и релаксацию. Каждая процедура подбирается индивидуально после консультации с врачом.",
    learnMore: "Узнать больше",

    // Services section
    servicesTitle: "Перечень бесплатных услуг для постояльцев:",
    service1: "Парафинотерапия",
    service2: "Магнитотерапия",
    service3: "Аппаратный амплипульс",
    service4: "Ингаляций",
    service5: "Лечебный массаж",
    service6: "УВЧ",
    service7: "СВЧ",
    service8: "Электрофорез",

    // Founder
    founderTitle: "Основательница курорта Сая",
    founderName: "Ахметова Улбосын Жузбаевна",
    founderText1:
      "45 лет жизни посвятила развитию Мангистауской области. Успешный предприниматель и строитель, начавшая свой путь в 1986 году. Создала три крупных предприятия и построила более 50 жилых домов для местных жителей.",
    founderText2:
      "Дом отдыха «Сая» — жемчужина теплого пляжа Актау, где ежедневно могут отдыхать и принимать лечение до 100 человек. Почетный строитель Республики Казахстан, меценат и общественный деятель с 25-летним стажем благотворительной деятельности.",

    // Reviews
    reviewsTitle: "Отзывы наших гостей",
    reviewsCount: "(105 отзывов)",
    review1:
      "Отличное место для отдыха и оздоровления! Термальные источники действительно помогают. Персонал очень внимательный, питание разнообразное. Обязательно вернемся еще раз.",
    review2:
      "Приехали семьей на 5 дней. Дети в восторге от бассейнов, а мы с женой наслаждались термальными ваннами. Номера чистые, территория ухоженная. Рекомендую!",
    review3:
      "После операции врач посоветовал термальные процедуры. В Сая получил именно то, что нужно. Вода действительно лечебная, чувствую себя намного лучше. Спасибо персоналу!",

    // Contact
    contactTitle: "Как добраться",
    contactText: "Мы находимся недалеко от аэропорта Актау. Добраться до нас легко и удобно.",
    byBus: "На автобусе",
    busRoute: 'Маршруты №6, №12 до остановки "Санаторий Сая".',
    ourAddress: "Наш адрес",
    address: "Мангыстауская область, г. Актау, 20-й км, 1/3",

    // Footer
    workingHours: "Режим работы",
    schedule: "Пн – Вс: 09:00 – 22:00",
    rightsReserved: "Все права защищены.",
    footerDescription:
      "Ваш источник здоровья и отдыха на берегу Каспийского моря. Откройте для себя силу термальных источников и обретите гармонию.",
    contacts: "Контакты",

    // Loading text
    loading: "Загрузка...",

    // Medical indications
    heartburn: "При изжоге, хроническом гастрите, язвенной болезни желудка и 12-перстной кишки в фазе ремиссии",
    liverDiseases: "Болезни печени, желчного пузыря и желчевыводящих путей",
    pancreasDiseases: "Болезни поджелудочной железы (хронический панкреатит)",
    diabetes: "При сахарном диабете, гипотиреозе, ожирении",
    kidneyDiseases: "При хроническом пиелонефрите, цистите и уретрите",
    cardiovascular: "Для оздоровления сердечно-сосудистой системы",
    musculoskeletal: "Заболевания опорно-двигательного аппарата",
    skinDiseases: "Заболевания кожи (дерматит, экзема, псориаз)",
    gynecological: "Гинекологические заболевания",
    urological: "Урологические заболевания",
    gastrointestinal: "Заболевания желудочно-кишечного тракта",
    nervous: "Заболевания центральной нервной системы",
    metabolic: "Болезни обмена веществ (эндокринологические)",
  },
  kz: {
    // Header
    bookButton: "БРОНДАУ",
    callbackText: "Кері қоңырау тапсырыс беру",

    // Navigation
    about: "Біз туралы",
    rooms: "Бөлмелер",
    treatment: "Емдеу",
    gallery: "Галерея",
    contacts: "Байланыс",

    // Hero section
    heroTitle: "SAYA THERMAL RESORT",
    heroSubtitle: "Актаудың табиғи емдік бұлағында дем алыңыз",
    watchVideo: "Бейнені көру",
    whatsapp: "WhatsApp-қа жазу",
    checkin: "Келу",
    checkout: "Кету",
    guests: "Қонақтар",
    guestsPlaceholder: "2 ересек, 0 бала",
    bookRoom: "БӨЛМЕ БРОНДАУ",

    // Booking modal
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

    // About section
    aboutTitle: "Біз туралы",
    aboutText1:
      "Сая демалыс үйі Каспий теңізі жағалауында сауықтыру мен релаксацияның бірегей тәжірибесін ұсынады. Біздің 47°C температурадағы термалды бұлақтар жыл бойы жұмыс істейді, операциядан кейін қалпына келтіру және денсаулықты нығайту үшін тамаша жағдайлар жасайды.",
    aboutText2:
      "Минералды сулар тері, бауыр, жүрек және бүйрек ауруларына көмектеседі. 5-7 күннің ішінде денсаулығыңыздың айтарлықтай жақсарғанын сезесіз.",
    thermalWaterTitle: "ТЕРМАЛДЫ МИНЕРАЛДЫ СУ",
    waterDepth: "983 метр тереңдіктен алынады",
    composition: "Құрамы:",
    compositionText: "Йод, Магний, Натрий, Калий, Кальций, Селен және Менделеев кестесінің 30-дан астам элементі",
    drinkingIndications: "Ішу үшін көрсетілімдер:",
    externalIndications: "Сыртқы қолдану үшін көрсетілімдер:",
    provenByScientists: "Біздің судың емдік қасиеттері ғалымдармен дәлелденген",

    // Rooms section
    roomsTitle: "Біздің бөлмелер",
    roomsSubtitle: "Демалыс пен сауықтыру үшін тамаша нұсқаны таңдаңыз.",
    allRoomsInclude: "Барлық бөлмелер қамтиды:",
    wifi: "Wi-Fi",
    meals: "4 рет тамақтану",
    cleaning: "Күнделікті тазалау",
    springAccess: "Бұлақтарға қол жеткізу",
    doctorConsult: "Дәрігер кеңесі",
    medicalProcedures: "Медициналық процедуралар",
    separateBeds: "2 бөлек төсек",
    bathroom: "Жуынатын бөлме",
    tv: "Теледидар",
    aircon: "Кондиционер",

    // Room types
    simpleRoom: "Қарапайым бөлме",
    simpleRoomPrice: "27 000 ₸",
    simpleRoomDesc: "2 орындық бөлмедегі бір орын, негізгі қолайлылықтар.",
    standardRoom: "Стандарт бөлме",
    standardRoomPrice: "60 000 ₸",
    standardRoomDesc: "2 қонаққа дейін, кең жуынатын бөлме, бөлек жатын бөлме және төсек.",
    vipRoom: "VIP бөлме",
    vipRoomPrice: "70 000 ₸",
    vipRoomDesc: "Жақсартылған бөлме, панорамалық көрініс, халаттар, мини-бар.",
    perDay: "/ тәулігіне",
    popular: "Танымал",
    book: "Брондау",

    // Room features
    comfortableBed: "Ыңғайлы төсек",
    bathroomRoom: "Жуынатын бөлме",
    television: "Теледидар",
    twoRooms: "Екі бөлме",
    additionalSofa: "Қосымша диван",
    spaciousBathroom: "Кең жуынатын бөлме",
    suitableForChildren: "Балаларға жарамды",
    panoramicSeaView: "Теңізге панорамалық көрініс",
    robesSlippers: "Халаттар мен тапочкалар",
    filledMinibar: "Толтырылған мини-бар",
    coffeeMachine: "Кофе машинасы",

    // Spa section
    spaTitle: "Спа және емдеу",
    spaText1:
      "Біздің спа-орталығы сауықтыру және релаксация процедураларының кең спектрін ұсынады. 47°C температурадағы минералды сумен термалды ванналар қан айналымын жақсартуға, стрессті жеңілдетуге және ағзаны жалпы сауықтыруға ықпал етеді.",
    spaText2:
      "Кәсіби терапевттер массаж, орау және қалпына келтіру мен релаксацияға бағытталған басқа процедураларды жүргізеді. Әрбір процедура дәрігермен кеңескеннен кейін жеке таңдалады.",
    learnMore: "Көбірек білу",

    // Services section
    servicesTitle: "Тұрғындар үшін тегін қызметтер тізімі:",
    service1: "Парафинотерапия",
    service2: "Магниттерапия",
    service3: "Аппараттық амплипульс",
    service4: "Ингаляциялар",
    service5: "Емдік массаж",
    service6: "УВЧ",
    service7: "СВЧ",
    service8: "Электрофорез",

    // Founder
    founderTitle: "Сая курортының негізін қалаушысы",
    founderName: "Ахметова Үлбосын Жүзбайқызы",
    founderText1:
      "Өмірінің 45 жылын Маңғыстау облысын дамытуға арнады. 1986 жылы өз жолын бастаған табысты кәсіпкер және құрылысшы. Үш ірі кәсіпорын құрды және жергілікті тұрғындар үшін 50-ден астам тұрғын үй салды.",
    founderText2:
      "«Сая» демалыс үйі — Актаудың жылы жағалауының маржаны, мұнда күн сайын 100-ге дейін адам дем алып, емдеу ала алады. Қазақстан Республикасының Құрметті құрылысшысы, меценат және 25 жылдық қайырымдылық қызмет тәжірибесі бар қоғам қайраткері.",

    // Reviews
    reviewsTitle: "Қонақтарымыздың пікірлері",
    reviewsCount: "(105 пікір)",
    review1:
      "Демалыс пен сауықтыру үшін тамаша орын! Термалды бұлақтар шынымен көмектеседі. Қызметкерлер өте мұқият, тамақтану әртүрлі. Міндетті түрде тағы келеміз.",
    review2:
      "Отбасымен 5 күнге келдік. Балалар бассейндерден қуанышта, ал біз әйелімізбен термалды ванналарды ләззат алдық. Бөлмелер таза, аумақ күтілген. Ұсынамын!",
    review3:
      "Операциядан кейін дәрігер термалды процедураларды кеңес берді. Сая-да дәл қажет нәрсені алдым. Су шынымен емдік, өзімді әлдеқайда жақсы сезінемін. Қызметкерлерге рахмет!",

    // Contact
    contactTitle: "Қалай жету керек",
    contactText: "Біз Актау әуежайынан алыс емеспіз. Бізге жету оңай және ыңғайлы.",
    byBus: "Автобуспен",
    busRoute: "№6, №12 маршруттары «Сая санаторийі» аялдамасына дейін.",
    ourAddress: "Біздің мекенжайымыз",
    address: "Маңғыстау облысы, Актау қ., 20-шы км, 1/3",

    // Footer
    workingHours: "Жұмыс режимі",
    schedule: "Дс – Жк: 09:00 – 22:00",
    rightsReserved: "Барлық құқықтар қорғалған.",
    footerDescription:
      "Каспий теңізі жағалауындағы денсаулық пен демалыс көзіңіз. Термалды бұлақтардың күшін ашып, үйлесімділікке жетіңіз.",
    contacts: "Байланыс",

    // Loading text
    loading: "Жүктелуде...",

    // Medical indications
    heartburn: "Өткізбеушілік, созылмалы гастрит, асқазан мен 12 елі ішектің жара ауруы кезінде ремиссия фазасында",
    liverDiseases: "Бауыр, өт қабы және өт жолдарының аурулары",
    pancreasDiseases: "Ұйқы безінің аурулары (созылмалы панкреатит)",
    diabetes: "Қант диабеті, гипотиреоз, семіздік кезінде",
    kidneyDiseases: "Созылмалы пиелонефрит, цистит және уретрит кезінде",
    cardiovascular: "Жүрек-қан тамыр жүйесін сауықтыру үшін",
    musculoskeletal: "Тірек-қимыл аппаратының аурулары",
    skinDiseases: "Тері аурулары (дерматит, экзема, псориаз)",
    gynecological: "Гинекологиялық аурулар",
    urological: "Урологиялық аурулар",
    gastrointestinal: "Асқорыту жолдарының аурулары",
    nervous: "Орталық жүйке жүйесінің аурулары",
    metabolic: "Зат алмасу аурулары (эндокринологиялық)",
  },
}

export default function SayaResortPage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [selectedRoom, setSelectedRoom] = useState("")
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isHeroImageLoading, setIsHeroImageLoading] = useState(true)
  const [language, setLanguage] = useState<"ru" | "kz">("ru")
  const [heroSlideIndex, setHeroSlideIndex] = useState(0)
  const [isVideoOpen, setIsVideoOpen] = useState(false)
  const [selectedCertificate, setSelectedCertificate] = useState<string | null>(null)

  const t = translations[language]

  // Hero slider images
  const heroImages = [
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%2027%20%D0%B8%D1%8E%D0%BB.%202025%20%D0%B3.%2C%2014_52_23-1h93SnRtfMNZIeS4L1yDZtHXmF4UK3.png",
      alt: "Вид на курорт Saya с красивыми зданиями и ухоженной территорией",
    },
    {
      src: "/hero/saya-2.jpg",
      alt: "Территория курорта Сая с зелеными насаждениями и ухоженными дорожками",
    },
    {
      src: "/hero/saya-view.jpg",
      alt: "Панорамный вид на курорт Сая с видом на Каспийское море",
    },
  ]

  const galleryImages = [
    {
      src: "/gallery/chess-area.jpg",
      alt: "Зона отдыха с шахматами - уютное место для спокойного времяпрепровождения",
      title: "Зона отдыха",
    },
    {
      src: "/gallery/bedroom.jpg",
      alt: "Комфортабельная спальня с современной мебелью и уютным интерьером",
      title: "Номер курорта",
    },
    {
      src: "/gallery/spa-bath.jpg",
      alt: "Спа-зона с деревянной купелью для релаксации и оздоровительных процедур",
      title: "Спа-процедуры",
    },
  ]

  const openBooking = (roomType: string) => {
    setSelectedRoom(roomType)
    setIsBookingOpen(true)
  }

  const closeBooking = () => {
    setIsBookingOpen(false)
    setSelectedRoom("")
  }

  const openVideo = () => {
    setIsVideoOpen(true)
  }

  const closeVideo = () => {
    setIsVideoOpen(false)
  }

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "ru" ? "kz" : "ru"))
  }

  // Auto-play gallery slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % galleryImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [galleryImages.length])

  // Auto-play hero slider
  useEffect(() => {
    const interval = setInterval(() => {
      setHeroSlideIndex((prev) => (prev + 1) % heroImages.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [heroImages.length])

  // Add this useEffect to initialize EmailJS when component mounts
  useEffect(() => {
    initEmailJS()
  }, [])

  // Replace the handleBookingSubmit function with this improved version
  const handleBookingSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const form = e.currentTarget
    const formData = new FormData(form)

    // Get form values
    const bookingData = {
      room_type: selectedRoom,
      checkin_date: formData.get("checkin_date") as string,
      checkout_date: formData.get("checkout_date") as string,
      guest_count: formData.get("guest_count") as string,
      full_name: formData.get("full_name") as string,
      phone: formData.get("phone") as string,
      email: formData.get("email") as string,
      additional_wishes: formData.get("additional_wishes") as string,
    }

    // Validate required fields
    if (
      !bookingData.checkin_date ||
      !bookingData.checkout_date ||
      !bookingData.guest_count ||
      !bookingData.full_name ||
      !bookingData.phone ||
      !bookingData.email
    ) {
      alert(language === "ru" ? "Пожалуйста, заполните все обязательные поля" : "Барлық міндетті өрістерді толтырыңыз")
      return
    }

    try {
      // Show loading state
      const submitButton = form.querySelector('button[type="submit"]') as HTMLButtonElement
      const originalText = submitButton.textContent
      submitButton.textContent = language === "ru" ? "Отправляем..." : "Жіберілуде..."
      submitButton.disabled = true

      // Send email using EmailJS
      const result = await sendBookingEmail(bookingData)

      if (result.success) {
        // Success - close booking modal and show success message
        closeBooking()

        // Show success message
        alert(
          language === "ru"
            ? "Заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.\n\nКонтакты для связи:\n📞 +7 (775) 502-09-86\n📧 saya.thermal.resort@gmail.com"
            : "Өтінім сәтті жіберілді! Біз сізбен жақын арада байланысамыз.\n\nБайланыс үшін:\n📞 +7 (775) 502-09-86\n📧 saya.thermal.resort@gmail.com",
        )

        // Reset form
        form.reset()
        setSelectedRoom("")

        // Optional: Send WhatsApp notification
        setTimeout(() => {
          const whatsappMessage = `Новая заявка на бронирование:\n\nИмя: ${bookingData.full_name}\nТелефон: ${bookingData.phone}\nНомер: ${bookingData.room_type}\nДаты: ${bookingData.checkin_date} - ${bookingData.checkout_date}`
          const whatsappUrl = `https://wa.me/77755020986?text=${encodeURIComponent(whatsappMessage)}`
          console.log("WhatsApp notification URL:", whatsappUrl)
        }, 1000)
      } else {
        throw new Error("EmailJS sending failed")
      }
    } catch (error) {
      console.error("Booking submission error:", error)
      alert(
        language === "ru"
          ? "Ошибка отправки заявки. Пожалуйста, попробуйте еще раз или свяжитесь с нами напрямую:\n\n📞 +7 (775) 502-09-86\n📧 saya.thermal.resort@gmail.com"
          : "Өтінім жіберу қатесі. Қайта көріңіз немесе бізбен тікелей байланысыңыз:\n\n📞 +7 (775) 502-09-86\n📧 saya.thermal.resort@gmail.com",
      )
    } finally {
      // Reset button state
      const submitButton = form.querySelector('button[type="submit"]') as HTMLButtonElement
      if (submitButton) {
        submitButton.textContent = language === "ru" ? "Отправить заявку" : "Өтінім жіберу"
        submitButton.disabled = false
      }
    }
  }

  return (
    <div className="flex flex-col min-h-dvh bg-white text-gray-800">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-sm border-b border-gray-200 transition-all duration-300">
        <div className="container mx-auto px-4 md:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/saya_logo_transparent-removebg-preview-Jn8R9ldqyyBXeEb9gxEPbmiO5bOmid.png"
              alt="Saya Thermal Resort Logo"
              className="h-12"
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.style.display = "none"
                const nextSibling = target.nextSibling as HTMLElement
                if (nextSibling) nextSibling.style.display = "block"
              }}
            />
            <span style={{ display: "none" }} className="text-gray-800 font-bold text-lg">
              SAYA
            </span>
            <div className="text-gray-800">
              <div className="font-serif text-lg">Сая</div>
              <div className="text-xs text-gray-600 -mt-1">{language === "ru" ? "дом отдыха" : "демалыс үйі"}</div>
            </div>
          </div>

          <nav className="hidden lg:flex items-center space-x-6 text-sm font-medium">
            <a href="#about" className="text-gray-700 hover:text-[#c5a059] transition-colors">
              {t.about}
            </a>
            <a href="#rooms" className="text-gray-700 hover:text-[#c5a059] transition-colors">
              {t.rooms}
            </a>
            <a href="#spa" className="text-gray-700 hover:text-[#c5a059] transition-colors">
              {t.treatment}
            </a>
            <a href="#gallery" className="text-gray-700 hover:text-[#c5a059] transition-colors">
              {t.gallery}
            </a>
            <a href="#contact" className="text-gray-700 hover:text-[#c5a059] transition-colors">
              {t.contacts}
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:text-[#c5a059] transition-colors border border-gray-300 rounded-md hover:border-[#c5a059]"
            >
              <Globe className="w-4 h-4" />
              <span className="uppercase">{language}</span>
            </button>

            <div className="hidden sm:block text-right">
              <a href="tel:+77755020986" className="font-semibold text-gray-800">
                +7 (775) 502-09-86
              </a>
              <div className="text-xs text-gray-500">{t.callbackText}</div>
            </div>
            <button
              onClick={() => openBooking(language === "ru" ? "Любой номер" : "Кез келген бөлме")}
              className="hidden md:inline-block bg-[#c5a059] text-white px-5 py-2.5 rounded-md text-sm font-semibold hover:bg-[#b18f4f] transition-colors"
            >
              {t.bookButton}
            </button>
          </div>
        </div>
      </header>

      {/* Booking Modal */}
      {isBookingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-800">{t.bookingTitle}</h2>
              <button onClick={closeBooking} className="text-gray-400 hover:text-gray-600 transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleBookingSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{t.roomType}</label>
                <input
                  type="text"
                  value={selectedRoom}
                  readOnly
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t.checkinDate}</label>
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
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t.checkoutDate}</label>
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
                <label className="block text-sm font-medium text-gray-700 mb-2">{t.guestCount}</label>
                <div className="relative">
                  <select
                    name="guest_count"
                    required
                    className="w-full px-3 py-2 pl-10 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#c5a059] focus:border-[#c5a059] appearance-none"
                  >
                    <option value="">{t.selectGuests}</option>
                    <option value="1">{t.guest1}</option>
                    <option value="2">{t.guest2}</option>
                    <option value="3">{t.guest3}</option>
                    <option value="4">{t.guest4}</option>
                  </select>
                  <Users className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{t.fullName}</label>
                <input
                  type="text"
                  name="full_name"
                  required
                  placeholder={t.namePlaceholder}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#c5a059] focus:border-[#c5a059] placeholder-gray-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{t.phoneNumber}</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder={t.phonePlaceholder}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#c5a059] focus:border-[#c5a059] placeholder-gray-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="your@email.com"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#c5a059] focus:border-[#c5a059] placeholder-gray-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{t.additionalWishes}</label>
                <textarea
                  rows={3}
                  name="additional_wishes"
                  placeholder={t.wishesPlaceholder}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#c5a059] focus:border-[#c5a059] placeholder-gray-400 resize-none"
                ></textarea>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={closeBooking}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-[#c5a059] text-white rounded-md hover:bg-[#b18f4f] transition-colors font-medium"
                >
                  {t.sendRequest}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Video Modal */}
      {isVideoOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex justify-between items-center p-4 border-b">
              <h3 className="text-lg font-semibold">Saya Thermal Resort</h3>
              <button onClick={closeVideo} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video">
              <iframe
                src="https://www.youtube.com/embed/cYi9vyySLb8"
                title="Saya Thermal Resort Video"
                className="w-full h-full"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}

      <main className="flex-1 pt-[72px]">
        {/* Hero Section with Slider */}
        <section className="relative w-full h-[calc(100vh-72px)] flex flex-col items-center justify-center text-white overflow-hidden">
          {/* Loading Indicator */}
          {isHeroImageLoading && (
            <div className="absolute inset-0 bg-gray-100 flex items-center justify-center z-20">
              <div className="flex flex-col items-center space-y-4">
                <div className="relative">
                  <div className="w-12 h-12 border-2 border-gray-300 border-t-[#c5a059] rounded-full animate-spin"></div>
                </div>
                <p className="text-gray-600 font-medium">{t.loading}</p>
              </div>
            </div>
          )}

          {/* Background Slider */}
          <div className="absolute inset-0">
            {heroImages.map((image, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  index === heroSlideIndex ? "opacity-100" : "opacity-0"
                }`}
              >
                <div className="absolute inset-0 bg-black/40 z-10" />
                <img
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                    isHeroImageLoading ? "opacity-0" : "opacity-100"
                  }`}
                  onLoad={() => setIsHeroImageLoading(false)}
                  onError={() => setIsHeroImageLoading(false)}
                />
              </div>
            ))}
          </div>

          <div className="relative z-20 text-center flex-grow flex flex-col items-center justify-center">
            <h1
              className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-wider font-thin mt-12 bg-transparent"
              style={{ textShadow: "2px 2px 4px rgba(0, 0, 0, 0.8), 1px 1px 2px rgba(0, 0, 0, 0.6)" }}
            >
              {t.heroTitle}
            </h1>
            <p
              className="mt-4 text-xl md:text-2xl font-light text-white/90 opacity-100 bg-[rgba(0,0,0,0.30978260869565216)] rounded-md px-4 py-2"
              style={{ textShadow: "1px 1px 3px rgba(0, 0, 0, 0.7), 0px 0px 2px rgba(0, 0, 0, 0.5)" }}
            >
              {t.heroSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-6">
              <button
                onClick={openVideo}
                className="flex items-center gap-2 border border-white/50 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-md hover:bg-white/20 transition-colors"
              >
                <PlayCircle className="w-5 h-5" />
                <span>{t.watchVideo}</span>
              </button>
              <a
                href="https://wa.me/77755020986"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-green-500 hover:bg-green-600 px-4 py-2 rounded-md transition-colors text-white"
              >
                <img src="/icons/whatsapp-icon.webp" alt="WhatsApp" className="w-5 h-5" />
                <span>{t.whatsapp}</span>
              </a>
            </div>
          </div>

          {/* Booking Form */}
          <div className="relative z-20 w-full max-w-6xl mx-auto p-4">
            <div className="bg-white text-gray-800 rounded-lg shadow-2xl p-4 md:p-2">
              <div className="grid grid-cols-2 md:grid-cols-4 items-center gap-4 md:gap-0">
                <div className="p-2 border-b md:border-b-0 md:border-r border-gray-200">
                  <label className="text-xs text-gray-500">{t.checkin}</label>
                  <input
                    type="text"
                    defaultValue="29.07.2025"
                    className="w-full text-base font-semibold bg-transparent focus:outline-none"
                  />
                </div>
                <div className="p-2 border-b md:border-b-0 md:border-r border-gray-200">
                  <label className="text-xs text-gray-500">{t.checkout}</label>
                  <input
                    type="text"
                    defaultValue="30.07.2025"
                    className="w-full text-base font-semibold bg-transparent focus:outline-none"
                  />
                </div>
                <div className="p-2 border-b md:border-b-0 md:border-r border-gray-200 col-span-2 md:col-span-1">
                  <label className="text-xs text-gray-500">{t.guests}</label>
                  <div className="flex items-center justify-between">
                    <input
                      type="text"
                      defaultValue={t.guestsPlaceholder}
                      className="w-full text-base font-semibold bg-transparent focus:outline-none"
                    />
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
                <div className="p-2 col-span-2 md:col-span-1">
                  <button
                    onClick={() => openBooking(language === "ru" ? "Любой номер" : "Кез келген бөлме")}
                    className="w-full bg-[#c5a059] text-white px-6 py-3 rounded-md text-base font-semibold hover:bg-[#b18f4f] transition-colors"
                  >
                    {t.bookRoom}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6 max-w-4xl text-center">
            <div className="mb-12">
              <div className="relative w-full max-w-4xl mx-auto">
                <div className="aspect-video rounded-xl overflow-hidden shadow-lg border border-gray-200">
                  <iframe
                    src="https://www.youtube.com/embed/cYi9vyySLb8?autoplay=1&mute=1&rel=0&modestbranding=1&showinfo=0&controls=1"
                    title="Saya Resort Video"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>

            <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-6 text-gray-900">{t.aboutTitle}</h2>
            <p className="text-base md:text-lg leading-relaxed text-gray-600 mb-8">{t.aboutText1}</p>
            <p className="text-base md:text-lg leading-relaxed text-black font-serif font-semibold">{t.aboutText2}</p>
          </div>

          {/* Thermal Water Info */}
          <div className="mt-16 max-w-6xl mx-auto px-4 md:px-6">
            <div className="border border-gray-200 rounded-xl p-8 shadow-sm bg-slate-800">
              <div className="text-center mb-8">
                <div className="flex items-center justify-center gap-4 mb-4 mt-4">
                  <div className="text-[#c5a059] text-2xl">◊◊◊</div>
                  <h3 className="text-2xl md:text-3xl font-bold font-serif text-yellow-600">{t.thermalWaterTitle}</h3>
                  <div className="text-[#c5a059] text-2xl">◊◊◊</div>
                </div>
                <p className="text-lg mb-6 text-gray-300">{t.waterDepth}</p>
                <div className="mb-8">
                  <h4 className="text-xl font-semibold mb-3 text-yellow-600">{t.composition}</h4>
                  <p className="text-lg text-slate-300 font-light">{t.compositionText}</p>
                </div>
              </div>

              <div className="mb-8">
                <h4 className="font-semibold mb-6 text-center text-4xl border-yellow-600 text-white border-b-2 pb-1.5">
                  {t.provenByScientists}
                </h4>
                <div className="flex justify-center gap-3">
                  <div
                    className="cursor-pointer transition-transform hover:scale-105"
                    onClick={() => setSelectedCertificate("cert1")}
                  >
                    <img
                      src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1%20zak-kKKEzLgFxee83dQYk97uFivkcMVIzU.png"
                      alt="Medical Certificate 1"
                      className="h-auto rounded-lg shadow-md border border-gray-200 w-9/12"
                    />
                  </div>
                  <div
                    className="cursor-pointer transition-transform hover:scale-105"
                    onClick={() => setSelectedCertificate("cert2")}
                  >
                    <img
                      src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2%20zak-6QK8y1jqsMPUWm6lQLwfIDD90StfsQ.png"
                      alt="Medical Certificate 2"
                      className="h-auto rounded-lg shadow-md border border-gray-200 w-9/12"
                    />
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8 text-white">
                <div>
                  <h4 className="text-xl font-semibold mb-4 border-b-2 pb-2 text-white border-yellow-600">
                    {t.drinkingIndications}
                  </h4>
                  <ul className="space-y-3 text-white">
                    <li className="flex items-start gap-2">
                      <span className="text-[#c5a059] mt-1">•</span>
                      <span>{t.heartburn}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#c5a059] mt-1">•</span>
                      <span>{t.liverDiseases}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#c5a059] mt-1">•</span>
                      <span>{t.pancreasDiseases}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#c5a059] mt-1">•</span>
                      <span>{t.diabetes}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#c5a059] mt-1">•</span>
                      <span>{t.kidneyDiseases}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#c5a059] mt-1">•</span>
                      <span>{t.cardiovascular}</span>
                    </li>
                  </ul>
                </div>

                <div className="text-white">
                  <h4 className="text-xl font-semibold mb-4 border-b-2 pb-2 text-white border-yellow-600">
                    {t.externalIndications}
                  </h4>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-[#c5a059] mt-1">•</span>
                      <span className="text-white">{t.musculoskeletal}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#c5a059] mt-1">•</span>
                      <span className="text-white">{t.skinDiseases}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#c5a059] mt-1">•</span>
                      <span className="text-white">{t.gynecological}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#c5a059] mt-1">•</span>
                      <span className="text-white">{t.urological}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#c5a059] mt-1">•</span>
                      <span className="text-white">{t.gastrointestinal}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#c5a059] mt-1">•</span>
                      <span className="text-white">{t.nervous}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#c5a059] mt-1">•</span>
                      <span className="text-white">{t.metabolic}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Rooms Section */}
        <section id="rooms" className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-gray-900 font-serif">
                  {t.roomsTitle}
                </h2>
                <p className="max-w-[900px] text-gray-600 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  {t.roomsSubtitle}
                </p>
              </div>
            </div>

            <div className="mx-auto max-w-5xl my-12 p-6 border border-blue-200 rounded-xl bg-white">
              <h3 className="text-xl font-semibold text-center mb-4 text-yellow-600">{t.allRoomsInclude}</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 text-center justify-items-center">
                <div className="flex flex-col items-center gap-2">
                  <Wifi className="w-6 h-6 text-yellow-600" />
                  <span className="text-sm">{t.wifi}</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Utensils className="w-6 h-6 text-yellow-600" />
                  <span className="text-sm">{t.meals}</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Paintbrush className="w-6 h-6 text-yellow-500" />
                  <span className="text-sm">{t.cleaning}</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Sparkles className="w-6 h-6 text-yellow-500" />
                  <span className="text-sm">{t.springAccess}</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <HeartPulse className="w-6 h-6 text-yellow-600" />
                  <span className="text-sm">{t.doctorConsult}</span>
                </div>
                <div className="flex flex-col items-center gap-2 lg:col-start-2">
                  <Stethoscope className="w-6 h-6 text-yellow-600" />
                  <span className="text-sm">{t.medicalProcedures}</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <BedDouble className="w-6 h-6 text-yellow-600" />
                  <span className="text-sm">{t.separateBeds}</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Droplets className="w-6 h-6 text-yellow-600" />
                  <span className="text-sm">{t.bathroom}</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Monitor className="w-6 h-6 text-yellow-600" />
                  <span className="text-sm">{t.tv}</span>
                </div>
                <div className="flex flex-col items-center gap-2 lg:col-start-3">
                  <AirVent className="w-6 h-6 text-yellow-600" />
                  <span className="text-sm">{t.aircon}</span>
                </div>
              </div>
            </div>

            <div className="mx-auto grid max-w-5xl items-stretch gap-8 sm:grid-cols-1 md:grid-cols-3">
              <div className="flex flex-col rounded-lg border border-gray-200 shadow-sm overflow-hidden max-w-sm mx-auto w-full">
                <div className="p-6 bg-white py-7">
                  <h3 className="text-2xl font-bold">{t.simpleRoom}</h3>
                  <p className="mt-2 text-4xl font-bold">
                    {t.simpleRoomPrice} <span className="text-lg font-normal text-gray-500">{t.perDay}</span>
                  </p>
                  <p className="mt-4 text-gray-600">{t.simpleRoomDesc}</p>
                </div>
                <div className="relative">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%D0%BF%D1%80%D0%BE%D1%81%D1%82%D0%BE%D0%B8%CC%86-cPE9aE8l7RgFkycST69sFUvo7gtKTB.png"
                    alt="Простой номер с двумя кроватями и базовыми удобствами"
                    className="w-full aspect-square object-cover"
                  />
                </div>
                <div className="p-6 bg-gray-50 flex-grow">
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>✓ {t.comfortableBed}</li>
                    <li>✓ {t.bathroomRoom}</li>
                    <li>✓ {t.television}</li>
                  </ul>
                </div>
                <div className="p-6 bg-white">
                  <button
                    onClick={() => openBooking(t.simpleRoom)}
                    className="w-full inline-flex h-10 items-center justify-center rounded-md bg-[#c5a059] px-8 text-sm font-medium text-white shadow transition-colors hover:bg-[#b18f4f]"
                  >
                    {t.book}
                  </button>
                </div>
              </div>

              <div className="flex flex-col rounded-lg border-2 border-[#c5a059] shadow-lg overflow-hidden relative max-w-sm mx-auto w-full">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-[100]">
                  <div className="bg-[#c5a059] text-white text-sm font-semibold shadow-lg border-2 border-white px-3 py-3 pt-2 pb-1 rounded-md">
                    {t.popular}
                  </div>
                </div>
                <div className="p-6 bg-white py-7">
                  <h3 className="text-2xl font-bold">{t.standardRoom}</h3>
                  <p className="mt-2 text-4xl font-bold">
                    {t.standardRoomPrice} <span className="text-lg font-normal text-gray-500">{t.perDay}</span>
                  </p>
                  <p className="mt-4 text-gray-600">{t.standardRoomDesc}</p>
                </div>
                <div className="relative">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%D1%81%D1%82%D0%B0%D0%BD%D1%80%D1%82.jpg-OVeyRrUP3PGpzP6nBNLxIzGmATnVyn.jpeg"
                    alt="Стандартный номер с комфортной мебелью и зоной отдыха"
                    className="w-full aspect-square object-cover"
                  />
                </div>
                <div className="p-6 bg-gray-50 flex-grow">
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>✓ {t.twoRooms}</li>
                    <li>✓ {t.additionalSofa}</li>
                    <li>✓ {t.spaciousBathroom}</li>
                    <li>✓ {t.suitableForChildren}</li>
                  </ul>
                </div>
                <div className="p-6 bg-white">
                  <button
                    onClick={() => openBooking(t.standardRoom)}
                    className="w-full inline-flex h-10 items-center justify-center rounded-md bg-[#c5a059] px-8 text-sm font-medium text-white shadow transition-colors hover:bg-[#b18f4f]"
                  >
                    {t.book}
                  </button>
                </div>
              </div>

              <div className="flex flex-col rounded-lg border border-gray-200 shadow-sm overflow-hidden max-w-sm mx-auto w-full">
                <div className="p-6 bg-white py-7">
                  <h3 className="text-2xl font-bold text-yellow-600">{t.vipRoom}</h3>
                  <p className="mt-2 text-4xl font-bold">
                    {t.vipRoomPrice} <span className="text-lg font-normal text-gray-500">{t.perDay}</span>
                  </p>
                  <p className="mt-4 text-gray-600">{t.vipRoomDesc}</p>
                </div>
                <div className="relative">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%D0%B2%D0%B8%D0%BF.jpg-4lJoNGbXcMOeLQXWpIzGNHL7PTUFA8.jpeg"
                    alt="VIP номер с роскошной мебелью и элегантным дизайном"
                    className="w-full aspect-square object-cover"
                  />
                </div>
                <div className="p-6 bg-gray-50 flex-grow">
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>✓ {t.panoramicSeaView}</li>
                    <li>✓ {t.robesSlippers}</li>
                    <li>✓ {t.filledMinibar}</li>
                    <li>✓ {t.coffeeMachine}</li>
                  </ul>
                </div>
                <div className="p-6 bg-white">
                  <button
                    onClick={() => openBooking(t.vipRoom)}
                    className="w-full inline-flex h-10 items-center justify-center rounded-md bg-[#c5a059] px-8 text-sm font-medium text-white shadow transition-colors hover:bg-[#b18f4f]"
                  >
                    {t.book}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Spa Section */}
        <section id="spa" className="py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6 lg:order-2">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-serif">{t.spaTitle}</h2>
                <p className="text-lg leading-relaxed text-gray-600">{t.spaText1}</p>
                <p className="text-lg leading-relaxed text-gray-600">{t.spaText2}</p>
                <div className="flex gap-4">
                  <button
                    onClick={() => openBooking("Спа и лечение")}
                    className="bg-[#c5a059] text-white px-8 py-3 text-sm font-medium tracking-wide uppercase hover:bg-[#b18f4f] transition-colors rounded-md"
                  >
                    {t.book}
                  </button>
                  <button
                    onClick={() => openBooking("Консультация")}
                    className="border-2 border-[#c5a059] text-[#c5a059] px-8 py-3 text-sm font-medium tracking-wide uppercase hover:bg-[#c5a059] hover:text-white transition-colors rounded-md"
                  >
                    {t.learnMore}
                  </button>
                </div>
              </div>
              <div className="lg:order-1">
                <img
                  src="/gallery/spa-bath.jpg"
                  alt="Спа-процедуры в курорте Сая"
                  className="w-full h-[500px] object-cover rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 md:py-32 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 font-serif">{t.servicesTitle}</h2>

              <div className="grid lg:grid-cols-3 gap-12 items-start">
                <div className="lg:col-span-1">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_2375.jpg-eknkwz1hNagKxBYXIf8FFGNB4dLjjw.jpeg"
                    alt="Медицинский кабинет с современным оборудованием для процедур"
                    className="w-full h-[400px] object-cover rounded-lg shadow-lg"
                  />
                </div>

                <div className="lg:col-span-2">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      {[t.service1, t.service2, t.service3, t.service4].map((service, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-[#c5a059] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          </div>
                          <p className="text-gray-700 leading-relaxed">{service}</p>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-4">
                      {[t.service5, t.service6, t.service7, t.service8].map((service, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-[#c5a059] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          </div>
                          <p className="text-gray-700 leading-relaxed">{service}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Founder Section */}
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <img
                  src="/new-founder-photo.jpg"
                  alt="Ахметова Улбосын Жузбаевна - основательница курорта Сая"
                  className="w-full h-[600px] object-cover rounded-lg shadow-lg"
                />
              </div>
              <div className="space-y-6">
                <div className="text-sm text-gray-500 uppercase tracking-wide">{t.founderTitle}</div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{t.founderName}</h2>
                <p className="text-lg leading-relaxed text-gray-600">{t.founderText1}</p>
                <p className="text-lg leading-relaxed text-gray-600">{t.founderText2}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section className="py-20 md:py-32 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 font-serif">{t.reviewsTitle}</h2>
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="flex items-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-5 h-5 ${star <= 4 ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                    />
                  ))}
                </div>
                <span className="text-lg font-medium text-gray-900 ml-2">4.6</span>
                <span className="text-gray-600">{t.reviewsCount}</span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                {
                  name: "Алия К.",
                  date: "2 недели назад",
                  text: t.review1,
                  initial: "А",
                  color: "bg-blue-100 text-blue-600",
                },
                {
                  name: "Данияр М.",
                  date: "1 месяц назад",
                  text: t.review2,
                  initial: "Д",
                  color: "bg-green-100 text-green-600",
                },
                {
                  name: "Серик Т.",
                  date: "3 недели назад",
                  text: t.review3,
                  initial: "С",
                  color: "bg-purple-100 text-purple-600",
                },
              ].map((review, index) => (
                <div key={index} className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-700 mb-6 leading-relaxed">"{review.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${review.color}`}>
                      <span className="font-semibold">{review.initial}</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{review.name}</p>
                      <p className="text-sm text-gray-500">{review.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-16">
              <div className="space-y-8">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-serif">{t.contactTitle}</h2>
                <p className="text-lg text-gray-600">{t.contactText}</p>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-gray-100 p-3 rounded-full">
                      <Bus className="h-6 w-6 text-gray-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">{t.byBus}</h3>
                      <p className="text-gray-600">{t.busRoute}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-gray-100 p-3 rounded-full">
                      <MapPin className="h-6 w-6 text-gray-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">{t.ourAddress}</h3>
                      <p className="text-gray-600">{t.address}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="rounded-lg overflow-hidden shadow-lg">
                <iframe
                  src="https://widgets.2gis.com/widget?type=firmsonmap&options=%7B%22pos%22%3A%7B%22lat%22%3A43.6532%2C%22lon%22%3A51.2001%2C%22zoom%22%3A16%7D%2C%22opt%22%3A%7B%22city%22%3A%22aktau%22%7D%2C%22org%22%3A%2270000001029046021%22%7D"
                  width="100%"
                  height="450"
                  frameBorder="0"
                  title="Карта проезда к курорту Saya на 2GIS"
                  className="w-full h-full min-h-[400px]"
                ></iframe>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Certificate Modal */}
      {selectedCertificate && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={() => setSelectedCertificate(null)}
              className="absolute -top-10 right-0 text-white hover:text-gray-300 transition-colors"
            >
              <X size={32} />
            </button>
            <img
              src={
                selectedCertificate === "cert1"
                  ? "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1%20zak-kKKEzLgFxee83dQYk97uFivkcMVIzU.png"
                  : "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2%20zak-6QK8y1jqsMPUWm6lQLwfIDD90StfsQ.png"
              }
              alt={`Medical Certificate ${selectedCertificate === "cert1" ? "1" : "2"}`}
              className="max-w-full max-h-full object-contain rounded-lg"
            />
          </div>
        </div>
      )}

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        <a
          href="https://wa.me/77755020986"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform overflow-hidden"
        >
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/social-whatsapp-circle-512-6Jik7duc6hDu1INWjVkkcUaarckZuP.webp"
            alt="WhatsApp"
            className="w-full h-full object-cover"
          />
        </a>
        <a
          href="tel:+77755020986"
          className="w-14 h-14 bg-[#c5a059] rounded-full flex items-center justify-center shadow-lg hover:bg-[#b18f4f] transition-colors bg-black"
        >
          <Phone className="w-6 h-6 text-white" />
        </a>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/saya_logo_transparent-removebg-preview-Jn8R9ldqyyBXeEb9gxEPbmiO5bOmid.png"
                  alt="Saya Thermal Resort Logo"
                  className="h-12 brightness-0 invert"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.style.display = "none"
                    const nextSibling = target.nextSibling as HTMLElement
                    if (nextSibling) nextSibling.style.display = "block"
                  }}
                />
                <span style={{ display: "none" }} className="text-white font-bold text-lg">
                  SAYA THERMAL
                </span>
                <div className="text-white">
                  <div className="font-serif text-lg">Сая</div>
                  <div className="text-sm opacity-75">Дом Отдыха</div>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed">{t.footerDescription}</p>
            </div>

            <div className="space-y-6">
              <h3 className="text-lg font-medium text-white">{t.contacts}</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-gray-400" />
                  <a href="tel:+77755020986" className="hover:text-white transition-colors">
                    +7‒775‒502‒09‒86
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <img src="/icons/whatsapp-icon.webp" alt="WhatsApp" className="w-5 h-5" />
                  <a
                    href="https://wa.me/77755020986"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {t.whatsapp}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <a href="mailto:saya.thermal.resort@gmail.com" className="hover:text-white transition-colors">
                    saya.thermal.resort@gmail.com
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Instagram className="w-5 h-5 text-gray-400" />
                  <a
                    href="https://instagram.com/saya_thermal"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    @saya_thermal
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-6">
              <h3 className="text-lg font-medium text-white">{t.workingHours}</h3>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-gray-400" />
                <span>{t.schedule}</span>
              </div>
              <div className="pt-4">
                <p className="text-sm text-gray-500">
                  &copy; {new Date().getFullYear()} Saya Thermal Resort. {t.rightsReserved}
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
