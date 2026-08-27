const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuToggle?.addEventListener("click", () => nav.classList.toggle("open"));
document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const closeModal = document.querySelector(".modal-close");

const descriptions = {

  "FlowerShop Online Shop":
    "Website online shop untuk jual beli bunga yang dibuat sebagai project pengembangan website menggunakan HTML dan CSS.",

  "AWS Highly Available Web Application":
    "Melakukan deployment web application dengan konsep highly available menggunakan layanan AWS.",

  "Networking & System Administrator":
    "Membangun dasar networking dan system administration melalui praktik konfigurasi jaringan dan pengelolaan sistem.",

  "CentOS & Linux CLI":
    "Melakukan instalasi CentOS serta konfigurasi Linux menggunakan Command Line Interface (CLI)."

};

document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("click", () => {
    const name = card.dataset.project;
    modalTitle.textContent = name;
    modalText.textContent = descriptions[name] || "Project detail.";
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});

function closeProjectModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}
closeModal?.addEventListener("click", closeProjectModal);
modal?.addEventListener("click", e => {
  if (e.target === modal) closeProjectModal();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeProjectModal();
});

const revealItems = document.querySelectorAll(".section-wrap, .contact-card");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.animate(
        [
          { opacity: 0, transform: "translateY(30px) rotate(-1deg)" },
          { opacity: 1, transform: "translateY(0) rotate(0deg)" }
        ],
        { duration: 650, easing: "cubic-bezier(.2,.8,.2,1)", fill: "forwards" }
      );
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });
revealItems.forEach(el => observer.observe(el));

document.addEventListener("pointermove", e => {
  if (Math.random() > 0.9) {
    const sparkle = document.createElement("span");
    sparkle.className = "sparkle";
    sparkle.textContent = Math.random() > 0.5 ? "✦" : "•";
    sparkle.style.left = `${e.clientX}px`;
    sparkle.style.top = `${e.clientY}px`;
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 650);
  }
});
