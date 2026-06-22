// Typing Effect
const roles = ["an AI/ML Engineer", "a Computer Vision Specialist", "a Kaggle Silver Medalist", "a Research Intern"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingTextSpan = document.querySelector(".typing-text");

function type() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
        typingTextSpan.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingTextSpan.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentRole.length) {
        typeSpeed = 2000; // Pause at end of word
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 500; // Pause before typing next word
    }

    setTimeout(type, typeSpeed);
}

// Mobile Navigation Toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinksList = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    navLinksList.classList.toggle("active");
    const icon = menuToggle.querySelector("i");
    if (navLinksList.classList.contains("active")) {
        icon.className = "fas fa-times";
    } else {
        icon.className = "fas fa-bars";
    }
});

// Close mobile menu on nav-link click
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        navLinksList.classList.remove("active");
        menuToggle.querySelector("i").className = "fas fa-bars";
    });
});

// Tab Switching
function switchTab(event, tabId) {
    // Hide all tab contents
    document.querySelectorAll(".tab-content").forEach(content => {
        content.classList.remove("active");
    });
    // Remove active class from all buttons
    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.classList.remove("active");
    });
    // Show current tab content & active class on button
    document.getElementById(tabId).classList.add("active");
    event.currentTarget.classList.add("active");
}

// Project Filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        // Remove active class from buttons
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const filter = button.getAttribute("data-filter");

        projectCards.forEach(card => {
            const categories = card.getAttribute("data-category").split(" ");
            if (filter === "all" || categories.includes(filter)) {
                card.style.display = "flex";
                setTimeout(() => card.style.opacity = "1", 50);
            } else {
                card.style.opacity = "0";
                setTimeout(() => card.style.display = "none", 300);
            }
        });
    });
});

// Active Link Highlight on Scroll
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 150)) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href").slice(1) === current) {
            link.classList.add("active");
        }
    });
});

// Contact Form Submit Handling
function handleContactSubmit(event) {
    event.preventDefault();
    const name = document.getElementById("name").value;
    alert(`Thank you, ${name}! Your message has been simulated successfully. Since this is a static page, please feel free to email me directly at verma.sanskar@gmail.com!`);
    event.target.reset();
}

// Terminal Mockup Functionality
const terminalBody = document.getElementById("terminal-body");
const terminalInput = document.getElementById("terminal-input");

// Command History
const commands = {
    help: () => `Available commands:
  <span class="cmd-text">about</span>     - Brief bio of Sanskar Verma
  <span class="cmd-text">skills</span>    - List core programming and AI skills
  <span class="cmd-text">projects</span>  - Show highlighted projects
  <span class="cmd-text">contact</span>   - Contact email, GitHub, LinkedIn links
  <span class="cmd-text">education</span> - Education timeline
  <span class="cmd-text">clear</span>     - Clear terminal screen`,
    
    about: () => `Sanskar Verma - B.Tech CSE AI/ML student at VIT Bhopal.
Kaggle Silver Medalist, AI developer, and builder.
Interests: LLMs, RAG, Computer Vision, LiDAR & GIS application.`,
    
    skills: () => `Languages: Python, SQL, C++ (Basic), JavaScript
Libraries: PyTorch, TensorFlow, Scikit-learn, XGBoost, Pandas
Domain: LLM Fine-Tuning, RAG, Segmentation, Time-series Forecasting`,
    
    projects: () => `1. Image Forgery Detection (Kaggle Silver, Top 55/7222)
2. DriftGuard (Anesthetic Depth Early Warning, MedTech Award)
3. RuinsFinder (LiDAR/Satellite geoglyph explorer)
4. Natural Language Video Editor (FFmpeg LLM CLI)`,
    
    contact: () => `Email: verma.sanskar@gmail.com
Phone: +91 80090 54115
GitHub: github.com/sanskar9999
LinkedIn: linkedin.com/in/sanskar-verma-645630251`,
    
    education: () => `- VIT Bhopal: B.Tech CSE (AI/ML) | CGPA: 8.22
- Decent School, Kota: Class 12 | 81.2%
- Stella Maris, Lucknow: Class 10 | 90.2%`
};

// Focus input on terminal container click
document.querySelector(".terminal-container").addEventListener("click", () => {
    terminalInput.focus();
});

terminalInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        const fullInput = terminalInput.value.trim();
        const cmd = fullInput.toLowerCase();
        
        // Remove input line and output results
        const inputLine = terminalInput.closest(".input-line");
        
        // Create static input display line
        const staticLine = document.createElement("div");
        staticLine.className = "terminal-line";
        staticLine.innerHTML = `<span class="prompt">sanskar@portfolio:~ $</span> <span>${fullInput}</span>`;
        terminalBody.insertBefore(staticLine, inputLine);
        
        // Clear input field
        terminalInput.value = "";
        
        if (cmd === "clear") {
            // Remove all terminal-lines except input
            const lines = terminalBody.querySelectorAll(".terminal-line");
            lines.forEach(line => {
                if (line !== inputLine) line.remove();
            });
        } else if (cmd) {
            const outputLine = document.createElement("div");
            outputLine.className = "terminal-line";
            if (commands[cmd]) {
                outputLine.innerHTML = commands[cmd]();
            } else {
                outputLine.innerHTML = `bash: command not found: ${cmd}. Type <span class="cmd-text">help</span> to list commands.`;
            }
            terminalBody.insertBefore(outputLine, inputLine);
        }
        
        // Scroll to bottom
        terminalBody.scrollTop = terminalBody.scrollHeight;
    }
});

// Run Init Actions
document.addEventListener("DOMContentLoaded", () => {
    type();
});
