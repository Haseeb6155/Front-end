// ===================== NAVBAR TOGGLE ===================== //
let navbar = document.querySelector('.header .navbar');
let menuBtn = document.querySelector('#menu');

// Toggle mobile menu on click
menuBtn.onclick = () => {
   menuBtn.classList.toggle('fa-times'); // change icon
   navbar.classList.toggle('active');    // show/hide menu
};

// Close menu when scrolling
window.onscroll = () => {
   menuBtn.classList.remove('fa-times');
   navbar.classList.remove('active');
};

// ===================== THEME SWITCH ===================== //
let themeBtn = document.querySelector('#theme-btn');

// Toggle dark/light theme
themeBtn.onclick = () => {
    themeBtn.classList.toggle('fa-sun'); // switch icon

    if(themeBtn.classList.contains('fa-sun')){
        document.body.classList.add('active'); // dark mode on
    } else {
        document.body.classList.remove('active'); // dark mode off
    }
};

// ===================== GALLERY SLIDER ===================== //
var swiper = new Swiper(".gallery-slider", {
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: "auto",
    coverflowEffect: {
      rotate: 20,
      stretch: 0,
      depth: 100,
      modifier: 1,
      slideShadows: true,
    },
    loop: true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    }
});

// ===================== REVIEW SLIDER ===================== //
var swiper = new Swiper(".review-slider", {
    loop: true,
    grabCursor: true,
    spaceBetween: 20,
    centeredSlides: true,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    pagination: {
        el: ".swiper-pagination",
    },
});

// ===================== AOS ANIMATION ===================== //
AOS.init({
  duration: 800, // animation duration
  delay: 400     // default delay
});
