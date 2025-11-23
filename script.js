// FAQ Accordion
const faqBtns = document.querySelectorAll(".faq-question");
faqBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        const panel = btn.nextElementSibling;
        panel.style.display = panel.style.display === "block" ? "none" : "block";
    });
});

// Tier Accordion
const accordions = document.querySelectorAll(".accordion");
accordions.forEach(acc => {
    acc.addEventListener("click", () => {
        acc.classList.toggle("active");
        const panel = acc.nextElementSibling;
        panel.style.display = panel.style.display === "block" ? "none" : "block";
    });
});

// Payment Simulation
document.querySelectorAll(".pay-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const tier = btn.getAttribute("data-tier");
        alert("Redirecting to secure payment for $" + tier);
        window.location.href = "https://www.paypal.com/checkout";
    });
});

// Floating objects cursor interaction
const floatingObjects = document.querySelectorAll('.floating-object');
document.addEventListener('mousemove', (e) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    floatingObjects.forEach((obj, i) => {
        const speed = (i + 1) * 5;
        obj.style.transform = `translate(${x*speed}px, ${y*speed}px)`;
    });
});

