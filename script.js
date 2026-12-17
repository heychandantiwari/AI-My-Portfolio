
/* =========================================
   CHANDAN TIWARI - AI PORTFOLIO JAVASCRIPT
   ========================================= */


/* 1. PRELOADER */

window.addEventListener("load", function () {

    const preloader = document.getElementById("preloader");

    if (preloader) {
        preloader.style.opacity = "0";

        setTimeout(() => {
            preloader.style.display = "none";
        }, 500);
    }

});


/* 2. MOBILE NAVIGATION MENU */

const menuIcon = document.getElementById("menu-icon");
const navbar = document.getElementById("navbar");

if (menuIcon && navbar) {

    menuIcon.addEventListener("click", function () {

        navbar.classList.toggle("active");

        const icon = menuIcon.querySelector("i");

        if (navbar.classList.contains("active")) {
            icon.classList.replace("fa-bars", "fa-xmark");
        } else {
            icon.classList.replace("fa-xmark", "fa-bars");
        }

    });

}


/* CLOSE MENU AFTER CLICKING LINK */

document.querySelectorAll(".navbar a").forEach(function (link) {

    link.addEventListener("click", function () {

        navbar.classList.remove("active");

        const icon = menuIcon?.querySelector("i");

        if (icon) {
            icon.classList.replace("fa-xmark", "fa-bars");
        }

    });

});


/* 3. AI TYPING ANIMATION */

const typingText = document.querySelector(".typing-text");

const words = [
    "Developer",
    "AI Explorer",
    "Programmer",
    "Data Analyst",
    "Technology Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    if (!typingText) return;

    const currentWord = words[wordIndex];

    if (isDeleting) {

        typingText.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

    } else {

        typingText.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

    }

    let speed = isDeleting ? 60 : 110;

    if (!isDeleting && charIndex === currentWord.length) {

        speed = 1500;
        isDeleting = true;

    } else if (isDeleting && charIndex === 0) {

        isDeleting = false;

        wordIndex++;

        if (wordIndex >= words.length) {
            wordIndex = 0;
        }

        speed = 400;

    }

    setTimeout(typeEffect, speed);

}

typeEffect();


/* 4. 3D MOUSE MOVEMENT */

const homeVisual = document.querySelector(".home-visual");

if (homeVisual) {

    homeVisual.addEventListener("mousemove", function (event) {

        const rect = homeVisual.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (centerY - y) / 25;
        const rotateY = (x - centerX) / 25;

        const core = homeVisual.querySelector(".ai-core");

        if (core) {
            core.style.transform =
                `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        }

    });

    homeVisual.addEventListener("mouseleave", function () {

        const core = homeVisual.querySelector(".ai-core");

        if (core) {
            core.style.transform = "";
        }

    });

}


/* 5. SCROLL REVEAL ANIMATION */

const revealElements = document.querySelectorAll(
    ".section-heading, .about-content, .skill-card, .project-card, .service-card, .contact-container"
);

revealElements.forEach(function (element) {

    element.classList.add("reveal");

});

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(function (element) {

    observer.observe(element);

});


/* 6. HEADER SCROLL EFFECT */

const header = document.querySelector(".header");

window.addEventListener("scroll", function () {

    if (header) {

        if (window.scrollY > 50) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }

});


/* 7. ACTIVE NAVIGATION LINK */

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });

    document.querySelectorAll(".navbar a").forEach(function (link) {

        link.classList.remove("active-link");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active-link");

        }

    });

});


/* 8. CONTACT FORM */

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = contactForm.querySelector(
            'input[type="text"]'
        ).value.trim();

        const email = contactForm.querySelector(
            'input[type="email"]'
        ).value.trim();

        const subject = contactForm.querySelectorAll(
            'input[type="text"]'
        )[1].value.trim();

        const message = contactForm.querySelector(
            "textarea"
        ).value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            alert("Please enter a valid email address.");

            return;

        }

        const receiverEmail = "YOUR_EMAIL@example.com";

        const mailSubject = encodeURIComponent(subject);

        const mailBody = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );

        window.location.href =
            `mailto:${receiverEmail}?subject=${mailSubject}&body=${mailBody}`;

    });

}


/* 9. FLOATING AI CARDS */

const floatingCards = document.querySelectorAll(".floating-card");

floatingCards.forEach(function (card, index) {

    card.addEventListener("mouseenter", function () {

        card.style.boxShadow =
            "0 0 30px rgba(0, 217, 255, 0.6)";

        card.style.borderColor = "#00d9ff";

    });

    card.addEventListener("mouseleave", function () {

        card.style.boxShadow = "";

        card.style.borderColor = "";

    });

});


/* 10. BACK TO TOP */

const backToTop = document.querySelector(".back-to-top");

if (backToTop) {

    backToTop.addEventListener("click", function (event) {

        event.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* 11. PAGE LOAD ANIMATION */

document.body.classList.add("js-loaded");


/* 12. CONSOLE WELCOME MESSAGE */

console.log(
    "%cWELCOME TO CHANDAN TIWARI'S PORTFOLIO",
    "color:#00d9ff;font-size:18px;font-weight:bold;"
);

console.log(
    "%cBuilding the Future with AI & Technology",
    "color:#8b5cf6;font-size:13px;"
);


/* =====================================
   NYRA AI CHAT SYSTEM - FIXED VERSION
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const nyraButton = document.getElementById("nyra-button");
    const nyraChat = document.getElementById("nyra-chat");
    const nyraClose = document.getElementById("nyra-close");
    const nyraMinimize = document.getElementById("nyra-minimize");
    const nyraForm = document.getElementById("nyra-form");
    const nyraInput = document.getElementById("nyra-input");
    const nyraMessages = document.getElementById("nyra-messages");

    /* CHECK HTML */

    if (
        !nyraButton ||
        !nyraChat ||
        !nyraClose ||
        !nyraMinimize ||
        !nyraForm ||
        !nyraInput ||
        !nyraMessages
    ) {
        console.error("NYRA: Required HTML elements missing!");
        return;
    }

    /* OPEN CHAT */

    nyraButton.addEventListener("click", function () {
        nyraChat.classList.toggle("active");
        nyraInput.focus();
    });

    /* CLOSE CHAT */

    nyraClose.addEventListener("click", function () {
        nyraChat.classList.remove("active");
    });

    /* MINIMIZE CHAT */

    nyraMinimize.addEventListener("click", function () {
        nyraChat.classList.remove("active");
    });

    /* ADD MESSAGE */

    function addMessage(message, type) {

        const div = document.createElement("div");

        div.className = type === "user"
            ? "nyra-message user-message"
            : "nyra-message bot-message";

        div.textContent = message;

        nyraMessages.appendChild(div);

        nyraMessages.scrollTop = nyraMessages.scrollHeight;
    }

    /* NYRA RESPONSE DATABASE */

    function getResponse(question) {

        const q = question.toLowerCase();

        if (/hello|hi|hey/.test(q)) {
            return "Hello! Welcome to Chandan's portfolio. I am NYRA, your AI assistant. How can I help you?";
        }

        if (/about|chandan|who/.test(q)) {
            return "Chandan Tiwari is a technology enthusiast with a BCA and MCA background. He is interested in AI, software development and data analytics.";
        }

        if (/skill|technology/.test(q)) {
            return "Chandan explores HTML, CSS, JavaScript, Python, Java, SQL, Power BI and Artificial Intelligence.";
        }

        if (/project|work/.test(q)) {
            return "Chandan's featured projects are HotelHub, NYRA AI Assistant and Data Analytics Dashboard.";
        }

        if (/hotel|hotelhub/.test(q)) {
            return "HotelHub is a hotel booking management project using Java, SQL, JDBC, HTML, CSS and JavaScript.";
        }

        if (/nyra|assistant/.test(q)) {
            return "I am NYRA, Chandan's AI assistant project. My vision is intelligent automation and voice interaction.";
        }

        if (/education|degree|study/.test(q)) {
            return "Chandan completed BCA from CCSU Meerut and MCA from Mangalyatan University.";
        }

        if (/github|code/.test(q)) {
            return "Visit Chandan's GitHub: https://github.com/heychandantiwari";
        }

        if (/contact|email|hire/.test(q)) {
            return "You can contact Chandan through the Contact section of this portfolio.";
        }

        if (/thank/.test(q)) {
            return "You're welcome! It was nice talking to you. 😊";
        }

        return "Interesting question! I am currently using a demo response system. You can ask me about Chandan, his skills, education or projects.";
    }

    /* SEND MESSAGE */

    function sendMessage(message) {

        const question = message.trim();

        if (!question) return;

        addMessage(question, "user");

        const typing = document.createElement("div");

        typing.className = "nyra-typing";
        typing.textContent = "NYRA is thinking...";

        nyraMessages.appendChild(typing);

        nyraMessages.scrollTop = nyraMessages.scrollHeight;

        setTimeout(function () {

            typing.remove();

            addMessage(getResponse(question), "bot");

        }, 900);

    }

    /* FORM SUBMIT */

    nyraForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const message = nyraInput.value.trim();

        if (!message) return;

        nyraInput.value = "";

        sendMessage(message);

    });

    /* QUICK QUESTIONS */

    document.querySelectorAll(".nyra-quick button").forEach(function (button) {

        button.addEventListener("click", function () {

            sendMessage(button.dataset.question);

        });

    });

    console.log("NYRA AI SYSTEM SUCCESSFULLY INITIALIZED!");

});
