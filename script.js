// 1. Toast Notification Helper
const toastEl = document.getElementById("toast");
const toastMessageEl = document.getElementById("toast-message");
let toastTimeoutId = null;

function showToast(message) {
    if (!toastEl || !toastMessageEl) return;

    toastMessageEl.textContent = message;
    toastEl.classList.add("show");

    if (toastTimeoutId) {
        clearTimeout(toastTimeoutId);
    }

    toastTimeoutId = setTimeout(() => {
        toastEl.classList.remove("show");
    }, 2600);
}

// 2. Mobile Menu Toggle
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
        const isOpen = mobileMenu.classList.toggle("open");
        mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    // Close the drawer when a user taps a navigation link
    mobileMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            mobileMenu.classList.remove("open");
            mobileMenuBtn.setAttribute("aria-expanded", "false");
        });
    });
}

// 3. Multi-Tag Project Filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        filterButtons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");

        const selectedFilter = button.dataset.filter;

        projectCards.forEach((card) => {
            // Split space-separated tags like "ai fullstack" into an array
            const categories = (card.dataset.category || "").trim().split(/\s+/);
            const matches = selectedFilter === "all" || categories.includes(selectedFilter);
            card.classList.toggle("hidden", !matches);
        });
    });
});

// 4. Copy Email to Clipboard
const copyEmailBtn = document.getElementById("copy-email-btn");
const emailTextEl = document.getElementById("email-text");

if (copyEmailBtn && emailTextEl) {
    copyEmailBtn.addEventListener("click", async () => {
        const email = emailTextEl.textContent.trim();

        try {
            await navigator.clipboard.writeText(email);
            showToast(`Copied ${email} to clipboard!`);
        } catch (error) {
            showToast("Could not copy automatically. Please copy manually.");
        }
    });
}

// 5. Resume Button Handler
const resumeBtn = document.getElementById("resume-btn");

if (resumeBtn) {
    resumeBtn.addEventListener("click", async () => {
        // Place your PDF at portfolio/resume.pdf when ready
        const resumeUrl = "resume.pdf";

        try {
            const check = await fetch(resumeUrl, { method: "HEAD" });
            if (check.ok) {
                window.open(resumeUrl, "_blank", "noopener,noreferrer");
                showToast("Opening resume.pdf...");
            } else {
                showToast("Add resume.pdf to your project folder to enable download.");
            }
        } catch (error) {
            showToast("Run a local server or add resume.pdf to open your resume.");
        }
    });
}

// 6. Contact Form Submission via API
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const formData = new FormData(contactForm);
        const payload = Object.fromEntries(formData.entries());

        formStatus.textContent = "Sending...";
        if (submitBtn) submitBtn.disabled = true;

        try {
            // Replace YOUR_PUBLIC_ACCESS_KEY with your actual Web3Forms public access key
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    access_key: "ea67efb4-ef7d-411c-beef-b06a13831ba8",
                    subject: `Portfolio Inquiry from ${payload.name}`,
                    ...payload,
                }),
            });

            const result = await response.json();

            if (response.ok && result.success) {
                formStatus.textContent = "Message sent! Thanks for reaching out.";
                showToast("Message delivered!");
                contactForm.reset();
            } else {
                formStatus.textContent = result.message || "Could not send message. Check your form key.";
            }
        } catch (error) {
            formStatus.textContent = "Network error while sending message.";
        } finally {
            if (submitBtn) submitBtn.disabled = false;
        }
    });
}
// 7. Light / Dark Mode Toggle
const themeToggleBtn = document.getElementById("theme-toggle");
const rootEl = document.documentElement;

// Load saved theme on startup (defaults to dark)
const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
if (savedTheme === "light") {
    rootEl.setAttribute("data-theme", "light");
    if (themeToggleBtn) themeToggleBtn.textContent = "🌙 Dark";
}

if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
        const isLight = rootEl.getAttribute("data-theme") === "light";

        if (isLight) {
            rootEl.removeAttribute("data-theme");
            localStorage.setItem("portfolio-theme", "dark");
            themeToggleBtn.textContent = "☀️ Light";
        } else {
            rootEl.setAttribute("data-theme", "light");
            localStorage.setItem("portfolio-theme", "light");
            themeToggleBtn.textContent = "🌙 Dark";
        }
    });
}