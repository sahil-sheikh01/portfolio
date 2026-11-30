import forever from "../assets/forever.webp"
import tomato from "../assets/tomato.webp"
import zentry from "../assets/zentry.webp"

import weatherApp from "../assets/weather-app.webp";
import toDoList from "../assets/to-do-list.webp";
import quizApp from "../assets/quiz-app.webp";
import passwordGenerator from "../assets/password-generator.webp";
import notesApp from "../assets/notes-app.webp";
import ageCalculator from "../assets/age-calculator.webp";
import quoteGenerator from "../assets/quote-generator.webp";
import qrCodeGenerator from "../assets/qr-code-generator.webp";
import toastNotification from "../assets/toast-notification.webp";
import musicPlayer from "../assets/music-player.webp";
import stopwatch from "../assets/stopwatch.webp";
import calculator from "../assets/calculator.webp";
import popup from "../assets/popup.webp";
import passwordToggle from "../assets/password-toggle.webp";
import darkThemeToggle from "../assets/dark-theme-toggle.webp";
import formValidation from "../assets/form-validation.webp";
import imageGallery from "../assets/image-gallery.webp";
import subscriptionForm from "../assets/subscription-form.webp";
import passwordStrength from "../assets/password-strength.webp";
import textToSpeech from "../assets/text-to-speech.webp";
import comingSoon from "../assets/coming-soon.webp";
import backgroundRemover from "../assets/background-remover.webp";
import miniCalendar from "../assets/mini-calendar.webp";
import selectMenu from "../assets/select-menu.webp";
import progressBar from "../assets/progress-bar.webp";
import productPage from "../assets/product-page.webp";
import cryptoWebsite from "../assets/crypto-website.webp";
import digitalClock from "../assets/digital-clock.webp";
import dragAndDrop from "../assets/drag-and-drop.webp";
import imageSearchEngine from "../assets/image-search-engine.webp";

const navItems = [
    {
        name: "Tech Stack",
        href: "#techStack"
    },
    {
        name: "Projects",
        href: "#projects"
    },
    {
        name: "About",
        href: "#about"
    },
    {
        name: "Contact",
        href: "#contact"
    },
];

const projects = [
    {
        id: 1,
        image: forever,
        name: "Forever",
        description: "A full stack e-commerce website built with MERN stack. Features product filtering and sorting, variant selection, cart and order management, Cash on Delivery, Stripe & Razorpay payments, user authentication, and an admin dashboard for managing products and orders.",
        tags: ["react", "tailwind", "javascript"],
        sourceCode: "https://github.com/sahil-sheikh01/forever",
        liveDemo: "https://forever-online-store.vercel.app/"
    },
    {
        id: 2,
        image: zentry,
        name: "Zentry",
        description: "A visually immersive, modern website built with React focused on smooth animations, creative transitions, interactive elements, and engaging UI/UX while keeping the codebase structured and reusable.",
        tags: ["react", "tailwind", "gsap"],
        sourceCode: "https://github.com/sahil-sheikh01/zentry-inspired-website",
        liveDemo: "https://zentry-inspired-site.vercel.app/"
    },
    {
        id: 3,
        image: tomato,
        name: "Tomato",
        description: "A modern food delivery website built with the MERN stack, featuring a user-friendly interface, seamless cart management, and a smooth ordering experience.",
        tags: ["react", "css", "javascript"],
        sourceCode: "https://github.com/sahil-sheikh01/tomato",
        liveDemo: "https://tomato-store.vercel.app/"
    }
];

const miniProjects = [
    {
        id: 1,
        image: weatherApp,
        name: "Weather App",
        description: "A simple weather app built using JavaScript that fetches real-time weather using an API that shows temperature, humidity, and wind speed.",
        sourceCode: "https://github.com/sahil-sheikh01/weather-app",
        liveDemo: "https://sahil-sheikh01.github.io/weather-app/"
    },
    {
        id: 2,
        image: toDoList,
        name: "To-do List",
        description: "A simple to-do list that allows users to manage their tasks with persistent data storage using local storage.",
        sourceCode: "https://github.com/sahil-sheikh01/to-do-list",
        liveDemo: "https://sahil-sheikh01.github.io/to-do-list/"
    },
    {
        id: 3,
        image: quizApp,
        name: "Quiz App",
        description: "A beginner-friendly quiz app that lets users answer MCQs and displays the total score after completion.",
        sourceCode: "https://github.com/sahil-sheikh01/quiz-app",
        liveDemo: "https://sahil-sheikh01.github.io/quiz-app/"
    },
    {
        id: 4,
        image: passwordGenerator,
        name: "Password Generator",
        description: "A simple random password generator that creates secure passwords using a mix of uppercase and lowercase letters, numbers, and special symbols.",
        sourceCode: "https://github.com/sahil-sheikh01/password-generator",
        liveDemo: "https://sahil-sheikh01.github.io/password-generator/"
    },
    {
        id: 5,
        image: notesApp,
        name: "Notes App",
        description: "A simple Notes app built with JavaScript that lets users create and delete notes effortlessly that saves data automatically in the browser using local storage.",
        sourceCode: "https://github.com/sahil-sheikh01/notes-app",
        liveDemo: "https://sahil-sheikh01.github.io/notes-app/"
    },
    {
        id: 6,
        image: ageCalculator,
        name: "Age Calculator",
        description: "A simple Age Calculator built using Javascript that lets users enter their date of birth and instantly view their exact age in years, months, and days.",
        sourceCode: "https://github.com/sahil-sheikh01/age-calculator",
        liveDemo: "https://sahil-sheikh01.github.io/age-calculator/"
    },
    {
        id: 7,
        image: quoteGenerator,
        name: "Quote Generator",
        description: "A simple Daily Quote app built using JavaScript that fetches random quotes from an API and lets users share them instantly on Twitter.",
        sourceCode: "https://github.com/sahil-sheikh01/quote-generator",
        liveDemo: "https://sahil-sheikh01.github.io/quote-generator/"
    },
    {
        id: 8,
        image: qrCodeGenerator,
        name: "QR Code Generator",
        description: "A simple QR Code Generator built using JavaScript that creates instant QR codes from user-entered URLs using an API.",
        sourceCode: "https://github.com/sahil-sheikh01/qr-code-generator",
        liveDemo: "https://sahil-sheikh01.github.io/qr-code-generator/"
    },
    {
        id: 9,
        image: toastNotification,
        name: "Toast Notification",
        description: "A simple toast notification system built using JavaScript that alerts multiple alerts like, Success, Error, and Invalid with smooth animations and auto-hide functionality.",
        sourceCode: "https://github.com/sahil-sheikh01/toast-notification",
        liveDemo: "https://sahil-sheikh01.github.io/toast-notification/"
    },
    {
        id: 10,
        image: musicPlayer,
        name: "Music Player",
        description: "A simple and interactive music player built using HTML, CSS and JavaScript where users can play, pause, and skip through songs using a customized progress bar.",
        sourceCode: "https://github.com/sahil-sheikh01/music-player",
        liveDemo: "https://sahil-sheikh01.github.io/music-player/"
    },
    {
        id: 11,
        image: stopwatch,
        name: "Stopwatch",
        description: "A simple stopwatch app built using HTML, CSS and JavaScript that lets users start, pause, and reset the time.",
        sourceCode: "https://github.com/sahil-sheikh01/stopwatch",
        liveDemo: "https://sahil-sheikh01.github.io/stopwatch/"
    },
    {
        id: 12,
        image: calculator,
        name: "Calculator",
        description: "A simple calculator app built with JavaScript that lets users perform basic arithmetic operations and percentage calculations.",
        sourceCode: "https://github.com/sahil-sheikh01/calculator",
        liveDemo: "https://sahil-sheikh01.github.io/calculator/"
    },
    {
        id: 13,
        image: popup,
        name: "Popup Message",
        description: "A simple pop-up project built using JavaScript that displays a success message when user clicks on the submit button.",
        sourceCode: "https://github.com/sahil-sheikh01/popup-message",
        liveDemo: "https://sahil-sheikh01.github.io/popup-message/"
    },
    {
        id: 14,
        image: passwordToggle,
        name: "Show/Hide Password",
        description: "A simple Show/Hide Password project built using JavaScript to show or hide passwords with an eye icon.",
        sourceCode: "https://github.com/sahil-sheikh01/show-hide-password",
        liveDemo: "https://sahil-sheikh01.github.io/show-hide-password/"
    },
    {
        id: 15,
        image: darkThemeToggle,
        name: "Dark Theme Toggle",
        description: "A simple portfolio website with smooth hover effects and dark mode support built using HTML, CSS and JavaScript.",
        sourceCode: "https://github.com/sahil-sheikh01/dark-theme-toggle",
        liveDemo: "https://sahil-sheikh01.github.io/dark-theme-toggle/"
    },
    {
        id: 16,
        image: formValidation,
        name: "Form Validation",
        description: "A simple form validation project built using JavaScript that validates full name, phone number, email Id, and message fields before form submission.",
        sourceCode: "https://github.com/sahil-sheikh01/form-validation",
        liveDemo: "https://sahil-sheikh01.github.io/form-validation/"
    },
    {
        id: 17,
        image: imageGallery,
        name: "Image Gallery",
        description: "A responsive image gallery with smooth navigation and looping effect built using HTML, CSS and JavaScript.",
        sourceCode: "https://github.com/sahil-sheikh01/image-gallery",
        liveDemo: "https://sahil-sheikh01.github.io/image-gallery/"
    },
    {
        id: 18,
        image: subscriptionForm,
        name: "Subscription Form",
        description: "A simple subscription form built using JavaScript that stores user email addresses directly in Google Sheets.",
        sourceCode: "https://github.com/sahil-sheikh01/subscription-form",
        liveDemo: "https://sahil-sheikh01.github.io/subscription-form/"
    },
    {
        id: 19,
        image: passwordStrength,
        name: "Password Checker",
        description: "A simple password checker built with HTML, CSS and JavaScript that displays real-time password strength with dynamic color changes.",
        sourceCode: "https://github.com/sahil-sheikh01/password-checker",
        liveDemo: "https://sahil-sheikh01.github.io/password-checker/"
    },
    {
        id: 20,
        image: textToSpeech,
        name: "Text-to-Speech Converter",
        description: "A simple Text-to-Speech application built with HTML, CSS, and JavaScript using the Web Speech API allowing users to convert their text into speech with different voice options.",
        sourceCode: "https://github.com/sahil-sheikh01/text-to-speech-converter",
        liveDemo: "https://sahil-sheikh01.github.io/text-to-speech-converter/"
    },
    {
        id: 21,
        image: comingSoon,
        name: "Coming Soon",
        description: "A simple Coming Soon landing page with a live countdown timer built using HTML, CSS, and JavaScript.",
        sourceCode: "https://github.com/sahil-sheikh01/coming-soon",
        liveDemo: "https://sahil-sheikh01.github.io/coming-soon/"
    },
    {
        id: 22,
        image: backgroundRemover,
        name: "Bg Remover Slider",
        description: "A simple background remover slider that displays before-and-after comparison of an image built with HTML, CSS, and JavaScript.",
        sourceCode: "https://github.com/sahil-sheikh01/bg-remover-slider",
        liveDemo: "https://sahil-sheikh01.github.io/bg-remover-slider/"
    },
    {
        id: 23,
        image: miniCalendar,
        name: "Mini Calendar",
        description: "A simple mini calendar that displays the current date, day, month, and year built using HTML, CSS, and JavaScript.",
        sourceCode: "https://github.com/sahil-sheikh01/mini-calendar",
        liveDemo: "https://sahil-sheikh01.github.io/mini-calendar/"
    },
    {
        id: 24,
        image: selectMenu,
        name: "Select Menu",
        description: "A simple custom select menu built with HTML, CSS, and JavaScript.",
        sourceCode: "https://github.com/sahil-sheikh01/select-menu",
        liveDemo: "https://sahil-sheikh01.github.io/select-menu/"
    },
    {
        id: 25,
        image: progressBar,
        name: "Progress Bar",
        description: "A simple circular progress bar with smooth animations and gradient effects, built using HTML, CSS, SVG, and JavaScript.",
        sourceCode: "https://github.com/sahil-sheikh01/progress-bar",
        liveDemo: "https://sahil-sheikh01.github.io/progress-bar/"
    },
    {
        id: 26,
        image: productPage,
        name: "Product Page",
        description: "A simple product page built with HTML, CSS, and JavaScript featuring an interactive image gallery and product details.",
        sourceCode: "https://github.com/sahil-sheikh01/product-page",
        liveDemo: "https://sahil-sheikh01.github.io/product-page/"
    },
    {
        id: 27,
        image: cryptoWebsite,
        name: "Cryptocurrency",
        description: "A simple cryptocurrency website built with HTML, CSS, and JavaScript that fetches real-time cryptocurrency prices using the CoinGecko API.",
        sourceCode: "https://github.com/sahil-sheikh01/cryptocurrency",
        liveDemo: "https://sahil-sheikh01.github.io/cryptocurrency/"
    },
    {
        id: 28,
        image: digitalClock,
        name: "Digital Clock",
        description: "A simple digital clock built with HTML, CSS, and JavaScript that displays the current time in hours, minutes, and seconds.",
        sourceCode: "https://github.com/sahil-sheikh01/digital-clock",
        liveDemo: "https://sahil-sheikh01.github.io/digital-clock/"
    },
    {
        id: 29,
        image: dragAndDrop,
        name: "Drag and Drop",
        description: "A simple Drag & Drop interface built with HTML, CSS, and JavaScript that lets users drag and drop items between containers.",
        sourceCode: "https://github.com/sahil-sheikh01/drag-and-drop",
        liveDemo: "https://sahil-sheikh01.github.io/drag-and-drop/"
    },
    {
        id: 30,
        image: imageSearchEngine,
        name: "Image Search Engine",
        description: "A simple Image Search Engine built with HTML, CSS, and JavaScript that fetches and displays images from the Unsplash API based on user search queries.",
        sourceCode: "https://github.com/sahil-sheikh01/image-search-engine",
        liveDemo: "https://sahil-sheikh01.github.io/image-search-engine/"
    },
]

export { navItems, projects, miniProjects };