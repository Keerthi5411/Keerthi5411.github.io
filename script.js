const images = [
  "images/mom1.jpeg", "images/mom2.jpeg", "images/mom3.jpeg",  "images/mom4.jpeg",  "images/mom5.jpeg",  "images/mom6.jpeg",
   "images/mom7.jpeg",  "images/mom8.jpeg",  "images/mom9.jpeg",  "images/mom10.jpeg",  "images/mom11.jpeg",  "images/mom12.jpeg",
    "images/mom13.jpeg",  "images/mom14.jpeg",  "images/mom15.jpeg",  "images/mom16.jpeg",  "images/mom17.jpeg",  "images/mom18.jpeg",
     "images/mom19.jpeg",  "images/mom20.jpeg",  "images/mom21.jpeg",  "images/mom22.jpeg",  "images/mom23.jpeg",  "images/mom24.jpeg"
];

let currentIndex = 0;
const slideshow = document.getElementById("slideshow");
const slideshowContainer = document.querySelector(".slideshow-container");
let slideshowInterval;

function showImage(index) {
  slideshow.classList.remove("show");
  setTimeout(() => {
    slideshow.src = images[index];
    slideshow.classList.add("show");
  }, 200);
}

function nextImage() {
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex);
}

function startSlideshow() {
  // Show slideshow
  slideshowContainer.style.display = "block";

  // Start auto slideshow
  showImage(currentIndex);
  slideshowInterval = setInterval(nextImage, 4000);

  // Play background music after user click
  const music = document.getElementById("bg-music");
  music.play().catch(err => console.log("Playback blocked:", err));
}

