// Typewriter effect
const typewriter = document.querySelector(".typewriter");
const words = ["Programmer 💻", "Anime Lover ✨", "Creative Developer ⚡"];
let wordIndex = 1;
let charIndex = 0;

function type() {
  if (charIndex < words[wordIndex].length) {
    typewriter.textContent += words[wordIndex].charAt(charIndex);
    charIndex++;
    setTimeout(type, 100);
  } else {
    setTimeout(erase, 1500);
  }
}

function erase() {
  if (charIndex > 0) {
    typewriter.textContent = words[wordIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(erase, 50);
  } else {
    wordIndex = (wordIndex + 1) % words.length;
    setTimeout(type, 500);
  }
}

document.addEventListener("DOMContentLoaded", type);
