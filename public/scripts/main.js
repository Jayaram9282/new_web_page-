// This file contains the JavaScript code that handles the functionality of the website, including smooth scrolling, audio controls, and animated transitions for the heartfelt message.

document.addEventListener("DOMContentLoaded", function() {
    // Smooth scrolling for anchor links
    const scrollLinks = document.querySelectorAll('a[href^="#"]');
    scrollLinks.forEach(link => {
        link.addEventListener("click", function(e) {
            e.preventDefault();
            const targetId = this.getAttribute("href");
            const targetElement = document.querySelector(targetId);
            targetElement.scrollIntoView({ behavior: "smooth" });
        });
    });

    // Audio player controls
    const audio = new Audio('audio/love-song.mp3');
    audio.loop = true;
    audio.volume = 0.5; // Default volume

    const playButton = document.getElementById("play-button");
    const pauseButton = document.getElementById("pause-button");
    const volumeControl = document.getElementById("volume-control");

    playButton.addEventListener("click", function() {
        audio.play();
    });

    pauseButton.addEventListener("click", function() {
        audio.pause();
    });

    volumeControl.addEventListener("input", function() {
        audio.volume = this.value;
    });

    // Animated text transition for the heartfelt message
    const messageElement = document.getElementById("heartfelt-message");
    const messageText = messageElement.textContent;
    messageElement.textContent = '';

    let index = 0;
    function typeMessage() {
        if (index < messageText.length) {
            messageElement.textContent += messageText.charAt(index);
            index++;
            setTimeout(typeMessage, 100); // Adjust typing speed here
        }
    }
    typeMessage();

    // Typewriter effect for any element with .typewriter-dynamic
    document.querySelectorAll('.typewriter-dynamic').forEach(el => {
      const text = el.textContent;
      el.textContent = '';
      let i = 0;
      function type() {
        if (i < text.length) {
          el.textContent += text.charAt(i);
          i++;
          setTimeout(type, 80);
        }
      }
      type();
    });
});

document.addEventListener('click', function(e) {
  // Heart burst effect
  const heart = document.createElement('div');
  heart.className = 'click-heart';
  heart.style.left = `${e.pageX - 20}px`;
  heart.style.top = `${e.pageY - 20}px`;
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 1200);

  // Animate rainbow text
  const rainbowText = document.querySelector('.rainbow-text');
  if (rainbowText) {
    rainbowText.classList.add('rainbow-animate');
    setTimeout(() => rainbowText.classList.remove('rainbow-animate'), 1000);
  }

  // Create a new image element
  const img = document.createElement('img');
  img.src = 'IMG-20250827-WA0010.jpg'; // Use any JPG you want
  img.className = 'mouse-anim-img';
  img.style.left = `${e.pageX - 60}px`;
  img.style.top = `${e.pageY - 60}px`;
  document.body.appendChild(img);

  // Remove after animation
  setTimeout(() => img.remove(), 1200);
});

document.addEventListener('click', function(e) {
  // Get a random image from the gallery
  const galleryImages = document.querySelectorAll('.gallery img');
  if (galleryImages.length === 0) return;
  const randomIndex = Math.floor(Math.random() * galleryImages.length);
  const src = galleryImages[randomIndex].src;

  // Create the zoom image near the mouse
  const zoomImg = document.createElement('img');
  zoomImg.src = src;
  zoomImg.className = 'mouse-zoom-img';
  zoomImg.style.left = `${e.pageX - 100}px`;
  zoomImg.style.top = `${e.pageY - 75}px`;
  document.body.appendChild(zoomImg);

  // Remove after animation
  setTimeout(() => zoomImg.remove(), 1200);
});

document.addEventListener('click', function(e) {
  const word = document.createElement('div');
  word.textContent = 'Love You Deepa';
  word.className = 'love-word-anim';
  word.style.left = `${e.pageX - 60}px`;
  word.style.top = `${e.pageY - 30}px`;
  document.body.appendChild(word);

  setTimeout(() => word.remove(), 1200);
});

window.addEventListener('DOMContentLoaded', () => {
  const bgMusic = document.getElementById('bg-music');
  if (bgMusic) {
    bgMusic.volume = 0.5;
    // Try to play after user interaction if blocked
    document.body.addEventListener('click', () => {
      if (bgMusic.paused) bgMusic.play();
    });
  }
});

setInterval(() => {
  const heart = document.createElement('div');
  heart.className = 'floating-heart';
  heart.style.setProperty('--rand', Math.random());
  heart.textContent = '💖';
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 6000);
}, 1200);