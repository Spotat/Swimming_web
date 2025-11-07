let sliderIndex = 1;
showSlides(sliderIndex);

function plusSlides(n) {
  showSlides(sliderIndex += n);
}

function currentSlide(n) {
  showSlides(sliderIndex = n);
}

// function autoSlide() {
//     plusSlides(1);
//     setTimeout(autoSlide, 3000);
// }

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlide");
  let dots = document.getElementsByClassName("dot");
  if (n > slides.length) {
        sliderIndex = 1;
    }    
  if (n < 1) {
        sliderIndex = slides.length;
    }
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";  
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[sliderIndex-1].style.display = "block";  
  dots[sliderIndex-1].className += " active";
}


// Initialize slider
document.addEventListener('DOMContentLoaded', () => {
    autoSlide()
}) 


let currentIndex = 0;
const slide = document.querySelector(".service_container");
const totalSlides = document.querySelectorAll(".service_box").length;

const showSlide = (slideIndex) => {
    
}
const moveSlide = (index) => {
    currentIndex += index;
    showSlide(1)
    slide.style.transform = `translateX(-${currentIndex * 80}%)`;
}

const autoSlide = () => {
    moveSlide(1);
    setTimeout(autoSlide, 3000)
}
