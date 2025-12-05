// ========== SLIDER FULL-WIDTH ALA WEBSITE UIN GUSDUR ==========
const slider = document.querySelector(".hero-slider .slides");
let imgs = document.querySelectorAll(".hero-slider .slides img");

// Clone awal dan akhir untuk infinite loop
const firstClone = imgs[0].cloneNode(true);
const lastClone = imgs[imgs.length - 1].cloneNode(true);

slider.appendChild(firstClone);
slider.insertBefore(lastClone, imgs[0]);

imgs = document.querySelectorAll(".hero-slider .slides img");

let index = 1;
let width = window.innerWidth; // supaya slider menyesuaikan layar
slider.style.transform = `translateX(-${width}px)`;

// Update posisi slider
function moveSlider(smooth = true) {
  slider.style.transition = smooth ? "0.6s ease-in-out" : "none";
  slider.style.transform = `translateX(-${index * width}px)`;
}

// Tombol NEXT
document.querySelector(".next").onclick = () => {
  index++;
  moveSlider();
};

// Tombol PREV
document.querySelector(".prev").onclick = () => {
  index--;
  moveSlider();
};

// Loop tanpa patah
slider.addEventListener("transitionend", () => {
  if (imgs[index].src === imgs[0].src) {
    index = 1;
    moveSlider(false);
  }
  if (imgs[index].src === imgs[imgs.length - 1].src) {
    index = imgs.length - 2;
    moveSlider(false);
  }
});

// Auto Slide
setInterval(() => {
  index++;
  moveSlider();
}, 4000);

// Update width saat resize (biar tetap full)
window.addEventListener("resize", () => {
  width = window.innerWidth;
  moveSlider(false);
});

function openPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

