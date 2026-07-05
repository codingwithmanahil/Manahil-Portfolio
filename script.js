// ================================
// Typing Animation
// ================================

const texts = [
  "Aspiring Software Engineer",
  "Frontend Developer",
  "Digital Marketer",
  "Graphic Designer",
  "Content Creator"
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingElement = document.getElementById("typing");

function typeEffect() {

    if (!typingElement) return;

    const currentText = texts[textIndex];

    if (isDeleting) {
        typingElement.textContent = currentText.substring(0, charIndex);
        charIndex--;

        if (charIndex < 0) {
            isDeleting = false;
            textIndex++;

            if (textIndex >= texts.length) {
                textIndex = 0;
            }
        }

    } else {

        typingElement.textContent = currentText.substring(0, charIndex);
        charIndex++;

        if (charIndex > currentText.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }
    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);
}

window.onload = function () {
    typeEffect();
};
/*==========================
    SCROLL TO TOP
==========================*/

const scrollTop = document.getElementById("scroll-top");

window.addEventListener("scroll", () => {

    if(window.scrollY >= 300){

        scrollTop.classList.add("show-scroll");

    }

    else{

        scrollTop.classList.remove("show-scroll");

    }

});
/*==========================
      AOS Animation
==========================*/

AOS.init({

    duration:1000,

    once:true,

    offset:120,

});
/*==========================
      COUNTER ANIMATION
==========================*/

const counters = document.querySelectorAll(".counter");

const startCounters = () => {

    counters.forEach(counter => {

        const target = +counter.getAttribute("data-target");
        let count = 0;

        const updateCounter = () => {

            const increment = target / 60;

            if(count < target){

                count += increment;

                counter.innerText = Math.ceil(count);

                requestAnimationFrame(updateCounter);

            }else{

                counter.innerText = target;

            }

        };

        updateCounter();

    });

};

window.addEventListener("load", startCounters);
/*==========================
      MOBILE MENU
==========================*/

const menuToggle = document.getElementById("menu-toggle");
const navbar = document.querySelector(".navbar");

menuToggle.addEventListener("click", () => {

    navbar.classList.toggle("active");

});
/*==========================
    ACTIVE NAVBAR
==========================*/

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});
/*==========================
        LOADER
==========================*/

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.classList.add("hide");

    },1000);

});
/*==========================
      CURSOR GLOW
==========================*/

const glow = document.querySelector(".cursor-glow");

if (glow) {
    document.addEventListener("mousemove", (e) => {
        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";
    });
}
// ================= EMAILJS =================

emailjs.init("Xv4nYsyQjxVG6xcSr");

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    emailjs.sendForm(
        "service_zss7fag",
        "template_3g64ouc",
        this
    )

    .then(() => {

        alert("✅ Message sent successfully!");

        contactForm.reset();

    })

    .catch((error) => {

        alert("❌ Failed to send message.");

        console.log(error);

    });

});