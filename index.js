// script.js

console.log("Portfolio Loaded Successfully!");

const buttons = document.querySelectorAll("button");

buttons.forEach((btn) => {
  btn.addEventListener("mouseenter", () => {
    btn.style.transform = "scale(1.05)";
    btn.style.transition = "0.3s";
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "scale(1)";
  });
});

// Select all project buttons
const projectButtons = document.querySelectorAll(".project-card button");

// Project Links
const projectLinks = [
  "https://elite-crew.netlify.app/",
  "https://interview-ai-psi-navy.vercel.app/",
  "https://youtube-nu-lovat.vercel.app",
];

// Add click events
projectButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    window.open(projectLinks[index], "_blank");
  });
});


// download CV functionality
document.querySelector(".cv-btn").addEventListener("click", function () {
  const link = document.createElement("a");
  link.href =
    "Ravish_Resume.pdf"; 
  link.download =
    "Ravish_Resume.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});


// Contact form validation and submission

document
  .querySelector(".contact-form button")
  .addEventListener("click", function (e) {
    e.preventDefault();

    const name = document
      .querySelector('.contact-form input[type="text"]')
      .value.trim();
    const email = document
      .querySelector('.contact-form input[type="email"]')
      .value.trim();
    const message = document
      .querySelector(".contact-form textarea")
      .value.trim();

    if (name === "" || email === "" || message === "") {
      alert("Please fill in all fields!");
      return;
    }

    alert(`Thank you, ${name}! Your message has been sent successfully.`);

    document.querySelector('.contact-form input[type="text"]').value = "";
    document.querySelector('.contact-form input[type="email"]').value = "";
    document.querySelector(".contact-form textarea").value = "";
  });