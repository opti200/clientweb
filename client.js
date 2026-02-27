// Sticky navbar shadow
let lastScroll = 0;
window.addEventListener("scroll", () => {
  const nav = document.getElementById("navbar");
  const currentScroll = window.scrollY;
  if(Math.abs(currentScroll - lastScroll) > 5){
    nav.classList.toggle("scrolled", currentScroll > 10);
    lastScroll = currentScroll;
  }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", e => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute("href"));
    if(target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    const navLinks = document.getElementById("navLinks");
    if(navLinks) navLinks.classList.remove("active");
  });
});

// Mobile menu toggle
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
if(hamburger && navLinks){
  hamburger.addEventListener("click", () => navLinks.classList.toggle("active"));
}

// Pricing CTA auto-fill
document.querySelectorAll('.pricing .cta').forEach(button => {
  button.addEventListener('click', () => {
    const plan = button.closest('.card').querySelector('h3').innerText;
    const messageInput = document.getElementById('contactMessage');
    if(messageInput) messageInput.value = `Hi, I am interested in the "${plan}" plan. `;
  });
});

// Fade-in cards
const cards = document.querySelectorAll('.card');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
},{threshold:0.3});
cards.forEach(card => observer.observe(card));

document.querySelector("form").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.querySelector("input[type='text']").value;
  const email = document.querySelector("input[type='email']").value;
  const message = document.getElementById("contactMessage").value;

  const whatsappMessage = `Hi OPTILANA,%0A%0AName: ${name}%0AEmail: ${email}%0AMessage: ${message}`;

  window.open(`https://wa.me/254768973497?text=${whatsappMessage}`, "_blank");
});