
const roles = [
    "Developer",
    "Designer",
    "Creator",
    "Problem Solver",
    "Innovator"
];
let currentRole = 0;
let charIndex = 0;
let isDeleting = false;
const typingSpeed = 100;
const deletingSpeed = 50;
const delayBetweenRoles = 2000;

function type() {
    const spanElement = document.querySelector(".typing-text span");
    if (!spanElement) {
        return;
    }
    const currentText = roles[currentRole];
    if (isDeleting) {
        spanElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        spanElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }
    if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        setTimeout(type, delayBetweenRoles);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        currentRole = (currentRole + 1) % roles.length;
        setTimeout(type, typingSpeed);
    } else {
        setTimeout(type, isDeleting ? deletingSpeed : typingSpeed);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    type();
});


// --- Active Nav Link on Scroll (New) ---
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        }
    });
};

const darkModeToggle = document.getElementById('darkModeToggle');
const body = document.body;
const moonIcon = darkModeToggle.querySelector('i');

const enableDarkMode = () => {
    body.classList.add('dark-mode');
    moonIcon.classList.remove('fa-moon');
    moonIcon.classList.add('fa-sun');
    localStorage.setItem('darkMode', 'enabled'); 
};

const disableDarkMode = () => {
    body.classList.remove('dark-mode');
    moonIcon.classList.remove('fa-sun');
    moonIcon.classList.add('fa-moon');
    localStorage.setItem('darkMode', 'disabled');
};

if (localStorage.getItem('darkMode') === 'enabled') {
    enableDarkMode();
}

darkModeToggle.addEventListener('click', () => {
    if (body.classList.contains('dark-mode')) {
        disableDarkMode();
    } else {
        enableDarkMode();
    }
});