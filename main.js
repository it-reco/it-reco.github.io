document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;

    const themeButton = document.querySelector("#theme-toggle");

    if (themeButton) {
        const savedTheme = localStorage.getItem("portfolio-theme");

        if (savedTheme === "light") {
            body.classList.add("light-mode");
        }

        themeButton.addEventListener("click", () => {
            body.classList.toggle("light-mode");

            localStorage.setItem(
                "portfolio-theme",
                body.classList.contains("light-mode") ? "light" : "dark"
            );
        });
    }

    const typingElement = document.querySelector(".typing-text");

    if (typingElement) {
        const words = [
            "Developer",
            "Programmer",
            "Tech Enthusiast",
            "Information Systems Student"
        ];

        let wordIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeEffect() {
            const word = words[wordIndex];

            typingElement.textContent = word.substring(0, charIndex);

            if (!deleting) {
                charIndex++;

                if (charIndex > word.length) {
                    deleting = true;
                    setTimeout(typeEffect, 1200);
                    return;
                }
            } else {
                charIndex--;

                if (charIndex < 0) {
                    deleting = false;
                    wordIndex = (wordIndex + 1) % words.length;
                    charIndex = 0;
                }
            }

            setTimeout(typeEffect, deleting ? 50 : 100);
        }

        typeEffect();
    }

    const revealElements = document.querySelectorAll(
        "section, .project-card, .skill-card, .social-card"
    );

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                }
            });
        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {
            element.classList.add("reveal");
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach(element => {
            element.classList.add("show");
        });
    }

    const topButton = document.querySelector("#back-to-top");

    if (topButton) {
        window.addEventListener("scroll", () => {
            topButton.classList.toggle("visible", window.scrollY > 400);
        });

        topButton.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    const menuButton = document.querySelector("#menu-toggle");
    const navigation = document.querySelector(".nav-links");

    if (menuButton && navigation) {
        menuButton.addEventListener("click", () => {
            navigation.classList.toggle("active");
        });

        navigation.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navigation.classList.remove("active");
            });
        });
    }

    const counters = document.querySelectorAll("[data-count]");

    if ("IntersectionObserver" in window) {
        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                const counter = entry.target;
                const target = Number(counter.dataset.count);
                const start = performance.now();

                function updateCounter(time) {
                    const progress = Math.min((time - start) / 1500, 1);
                    counter.textContent = Math.floor(target * progress);

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                }

                requestAnimationFrame(updateCounter);
                observer.unobserve(counter);
            });
        });

        counters.forEach(counter => counterObserver.observe(counter));
    }

    const terminalInput = document.querySelector("#terminal-input");
    const terminalOutput = document.querySelector("#terminal-output");

    if (terminalInput && terminalOutput) {
        const commands = {
            help: [
                "Available Commands:",
                "about - About Sajad",
                "skills - My Skills",
                "projects - My Projects",
                "contact - Contact Information",
                "clear - Clear Terminal"
            ],
            about: [
                "Name: Sajad Ali",
                "Location: Basrah, Iraq",
                "University: University of Basrah",
                "Department: Information Systems"
            ],
            skills: [
                "HTML",
                "CSS",
                "JavaScript",
                "C++",
                "Java",
                "Python"
            ],
            projects: [
                "Portfolio Website",
                "Web Development Projects"
            ],
            contact: [
                "Instagram: @nrrnr",
                "Telegram: @vvv0vr"
            ]
        };

        function printLine(text) {
            const line = document.createElement("div");
            line.textContent = text;
            terminalOutput.appendChild(line);
        }

        terminalInput.addEventListener("keydown", event => {
            if (event.key !== "Enter") return;

            const command = terminalInput.value.trim().toLowerCase();

            if (!command) return;

            printLine("sajad@portfolio:~$ " + command);

            if (command === "clear") {
                terminalOutput.innerHTML = "";
            } else if (commands[command]) {
                commands[command].forEach(printLine);
            } else {
                printLine("Command not found. Type 'help'.");
            }

            terminalInput.value = "";
            terminalOutput.scrollTop = terminalOutput.scrollHeight;
        });
    }
});