// ==========================
// INIT AOS
// ==========================
AOS.init({
  duration: 1000,
  once: true
});


// ==========================
// STICKY HEADER SHADOW
// ==========================
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header");
  header.classList.toggle("scrolled", window.scrollY > 10);
});


// ==========================
// TESTIMONIAL SLIDER (AUTO + MANUAL CONTROL)
// ==========================
let currentSlide = 0;
const testimonials = document.querySelectorAll(".testimonial");
const dots = document.querySelectorAll(".dot");
let sliderInterval;

function showSlide(index) {
  testimonials.forEach((t, i) => {
    t.classList.remove("active");
    dots[i].classList.remove("active");
  });

  testimonials[index].classList.add("active");
  dots[index].classList.add("active");
}

// AUTO SLIDE FUNCTION
function startSlider() {
  sliderInterval = setInterval(() => {
    currentSlide = (currentSlide + 1) % testimonials.length;
    showSlide(currentSlide);
  }, 4000);
}

// RESET SLIDER WHEN USER CLICKS DOT
dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    currentSlide = i;
    showSlide(i);

    clearInterval(sliderInterval);
    startSlider();
  });
});

// START SLIDER
if (testimonials.length > 0) {
  startSlider();
}


// ==========================
// WHATSAPP FORM (LOADING + SUCCESS UX)
// ==========================
const form = document.getElementById("enquiryForm");

if (form) {
  const submitBtn = form.querySelector(".submit-btn");

  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const inputs = form.querySelectorAll("input, textarea");
    const name = inputs[0].value.trim();
    const email = inputs[1].value.trim();
    const phone = inputs[2].value.trim();
    const message = inputs[3].value.trim();

    // BASIC VALIDATION
    if (!name || !email || !phone) {
      alert("Please fill in all required fields.");
      return;
    }

    // LOADING STATE
    submitBtn.innerHTML = "Sending...";
    submitBtn.disabled = true;

    const text = `Hello Bellmezz Global Services,

I would like to make an enquiry.

My Details:
Name: ${name}
Email: ${email}
Phone: ${phone}

Message:
${message || "No additional message"}`;

    const encodedText = encodeURIComponent(text);
    const whatsappURL = `https://wa.me/2348055254945?text=${encodedText}`;

    // SIMULATED DELAY FOR BETTER UX
    setTimeout(() => {
      submitBtn.innerHTML = "Redirecting...";

      setTimeout(() => {
        window.open(whatsappURL, "_blank");

        // RESET FORM
        form.reset();
        submitBtn.innerHTML = "Submit Enquiry";
        submitBtn.disabled = false;

      }, 1200);

    }, 1000);
  });
}