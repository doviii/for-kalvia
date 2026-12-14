/* =========================
   MUSIC PLAYER
========================= */

const music = document.getElementById("backgroundMusic");

const musicButton = document.getElementById("musicButton");

const musicText = document.getElementById("musicText");


let isPlaying = false;


musicButton.addEventListener("click", async () => {

    if (!isPlaying) {

        try {

            await music.play();

            isPlaying = true;

            musicText.textContent = "Playing our song ♡";

        } catch (error) {

            musicText.textContent = "Music unavailable";

        }

    } else {

        music.pause();

        isPlaying = false;

        musicText.textContent = "Play our song";

    }

});


/* =========================
   FLOATING HEARTS
========================= */

const heartContainer = document.getElementById("hearts");


function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "♡";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize = (12 + Math.random() * 20) + "px";

    heart.style.animationDuration = (8 + Math.random() * 8) + "s";

    heartContainer.appendChild(heart);


    setTimeout(() => {

        heart.remove();

    }, 16000);

}


setInterval(createHeart, 1200);


/* =========================
   SCROLL NAVIGATION
========================= */

const openLetterButton = document.getElementById("openLetterButton");

openLetterButton.addEventListener("click", () => {

    const messageSection = document.getElementById("message");

    messageSection.scrollIntoView({

        behavior: "smooth"

    });

});


/* =========================
   SCROLL REVEAL
========================= */

const revealElements = document.querySelectorAll(
    ".section, .photo-card, .quote-container, .letter-card, .final-content"
);


revealElements.forEach((element) => {

    element.classList.add("reveal");

});


const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

        }

    });

}, {

    threshold: 0.15

});


revealElements.forEach((element) => {

    observer.observe(element);

});