// Hamburger Menu
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});

// Typing Animation
const typingText = document.querySelector('.typing');
const words = ["Web Developer", "Frontend Developer", "Designer"];
let i = 0;
let j = 0;
let currentWord = '';
let isDeleting = false;

function type() {
    if(i >= words.length) i = 0;
    currentWord = words[i];

    if(isDeleting) {
        typingText.textContent = currentWord.substring(0, j--);
        if(j < 0){
            isDeleting = false;
            i++;
        }
    } else {
        typingText.textContent = currentWord.substring(0, j++);
        if(j > currentWord.length){
            isDeleting = true;
            j = currentWord.length;
        }
    }
    setTimeout(type, 150);
}

type();