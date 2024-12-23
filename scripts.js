const slides = document.getElementById("promo-slides");
const dots = document.querySelectorAll(".dot");
const prevArrow = document.getElementById("prev-arrow");
const nextArrow = document.getElementById("next-arrow");

let currentIndex = 0;
const totalSlides = dots.length;

function updateSlides(index) {
  slides.style.transition = "transform 1s ease-in-out"; // Ensure smooth transition
  slides.style.transform = `translateX(-${index * 100}%)`; // Slide the images

  // Update active dot
  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
}

// Manual Navigation (Prev)
prevArrow.addEventListener("click", () => {
  currentIndex = currentIndex > 0 ? currentIndex - 1 : totalSlides - 1; // Loop back to last slide if at the first one
  updateSlides(currentIndex);
});

// Manual Navigation (Next)
nextArrow.addEventListener("click", () => {
  currentIndex = currentIndex < totalSlides - 1 ? currentIndex + 1 : 0; // Loop back to the first slide if at the last one
  updateSlides(currentIndex);
});

// Dot Navigation
dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    currentIndex = parseInt(dot.getAttribute("data-index"));
    updateSlides(currentIndex);
  });
});

// Automatic Slide (Infinite loop)
function autoSlide() {
  currentIndex = currentIndex < totalSlides - 1 ? currentIndex + 1 : 0; // Loop back to the first slide when at the last one
  updateSlides(currentIndex);
}

// Auto Slide every 4 seconds
setInterval(autoSlide, 4000); // Change interval time as needed

$(document).ready(function () {
  $(".testimonial-slider").slick({
    autoplay: true,
    autoplaySpeed: 1000,
    speed: 600,
    draggable: true,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    dots: false,
    responsive: [
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 575,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  });
});

const products = [
  { src: "product1.jpg", alt: "Product 1" },
  { src: "product2.jpg", alt: "Product 2" },
  { src: "product3.jpg", alt: "Product 3" },
  { src: "product4.jpg", alt: "Product 4" },
  { src: "product5.jpg", alt: "Product 5" },
  { src: "product6.jpg", alt: "Product 6" },
];

const productGrid = document.getElementById("productGrid");
const progressSteps = document.querySelectorAll(".progress div");

function renderProducts() {
  productGrid.innerHTML = "";
  products.forEach((product) => {
    const productDiv = document.createElement("div");
    productDiv.className = "product";

    const img = document.createElement("img");
    img.src = product.src;
    img.alt = product.alt;

    const favorite = document.createElement("div");
    favorite.className = "favorite";
    favorite.innerHTML = "&#x2661;";

    productDiv.appendChild(img);
    productDiv.appendChild(favorite);

    productGrid.appendChild(productDiv);
  });
}

document.getElementById("prevButton").addEventListener("click", () => {
  productGrid.scrollBy({ left: -200, behavior: "smooth" });
});

document.getElementById("nextButton").addEventListener("click", () => {
  productGrid.scrollBy({ left: 200, behavior: "smooth" });
});

progressSteps.forEach((step, index) => {
  step.addEventListener("click", () => {
    document.querySelector(".progress .active").classList.remove("active");
    step.classList.add("active");
    console.log(`Switched to step ${index + 1}`);
  });
});

renderProducts();
