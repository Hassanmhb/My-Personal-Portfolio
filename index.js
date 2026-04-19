// = LOADER =
const fusionBox = document.getElementById('fusion-box');
const loaderDiv = document.getElementById('loader-wrapper');
const coreIcon = document.getElementById('core-icon');
const brandingBox = document.getElementById('branding-box');
const typeTarget = document.getElementById('typewriter-name');
const roleTextEl = document.getElementById('role-text');

const fullName = "Hassan Baig";
const skillsList = ['HTML5', 'CSS3', 'JavaScript', 'React JS',  'Firebase', 'Git'];

function createSkill() {
    const skill = document.createElement('div');
    skill.className = 'skill-tag';
    skill.innerText = skillsList[Math.floor(Math.random() * skillsList.length)];
    const angle = Math.random() * Math.PI * 2;
    const distance = window.innerWidth > 768 ? 450 : 250;
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;
    skill.style.setProperty('--x', `${x}px`);
    skill.style.setProperty('--y', `${y}px`);
    fusionBox.appendChild(skill);
    setTimeout(() => skill.remove(), 2500);
}

const skillInterval = setInterval(createSkill, 300);

function typeName() {
    let i = 0;
    typeTarget.innerHTML = "";
    const interval = setInterval(() => {
        typeTarget.innerHTML += fullName.charAt(i);
        i++;
        if (i >= fullName.length) {
            clearInterval(interval);
            roleTextEl.style.opacity = "1";
            setTimeout(() => {
                loaderDiv.classList.add('reveal-site');
                setTimeout(() => {
                    document.body.classList.add('loaded');
                    AOS.init({ duration: 750, once: true });
                }, 300);
            }, 1500);
        }
    }, 100);
}

function startReveal() {
    clearInterval(skillInterval);
    coreIcon.style.display = "none";
    document.querySelectorAll('.skill-tag').forEach(s => s.remove());
    brandingBox.style.display = "block";
    typeName();
}

window.addEventListener('load', () => {
    setTimeout(startReveal, 3000);
});

setTimeout(() => {
    if (loaderDiv && !loaderDiv.classList.contains('reveal-site')) startReveal();
}, 7000);

// = MY TYPING EFFECT =
const phrases = ["Frontend Design.", "Clean UIs.", "Fast Experiences."];
let pIdx = 0, cIdx = 0, isDel = false;
const typingEl = document.getElementById("typing-text");

function typeLoop() {
    if (!typingEl) return;
    const curr = phrases[pIdx];
    typingEl.textContent = isDel ? curr.slice(0, cIdx - 1) : curr.slice(0, cIdx + 1);
    cIdx = isDel ? cIdx - 1 : cIdx + 1;
    let speed = isDel ? 45 : 100;
    if (!isDel && cIdx === curr.length) {
        isDel = true;
        speed = 2000;
    } else if (isDel && cIdx === 0) {
        isDel = false;
        pIdx = (pIdx + 1) % phrases.length;
        speed = 400;
    }
    setTimeout(typeLoop, speed);
}
typeLoop();

// = TERMINAL Professional JavaScript Object Format =
const termLines = [
    { t: "out", html: '<span class="t-val">"Muhammad Hassan Baig"</span>' },
    { t: "cmd", txt: "cat skills.json" },
    { t: "out", html: '<span class="t-str">{</span><br>&nbsp;&nbsp;<span class="t-key">"frontend"</span>: <span class="t-str">["HTML5", "CSS3", "JavaScript", "React"]</span>,<br>&nbsp;&nbsp;<span class="t-key">"backend"</span>: <span class="t-str">["Node.js", "Firebase"]</span>,<br>&nbsp;&nbsp;<span class="t-key">"tools"</span>: <span class="t-str">["Git", "GitHub", "Vercel"]</span><br><span class="t-str">}</span>' },
    { t: "cmd", txt: "echo $STATUS" },
    { t: "out", html: '<span class="t-comment">{ status: "open_to_work", message: "🚀 Available for opportunities" }</span>' }
];

function buildTerminal() {
    const body = document.getElementById("terminalBody");
    if (!body || body.children.length > 0) return;
    termLines.forEach((line, idx) => {
        setTimeout(() => {
            const div = document.createElement("div");
            div.className = "t-line";
            if (line.t === "cmd") {
                div.innerHTML = '<span class="t-prompt">~/portfolio$</span> <span class="t-cmd">' + line.txt + '</span>';
            } else {
                div.innerHTML = line.html;
            }
            body.appendChild(div);
        }, idx * 400);
    });
}

const aboutObs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
        buildTerminal();
        aboutObs.disconnect();
    }
}, { threshold: 0.2 });
aboutObs.observe(document.getElementById("About"));

// = DARK MODE =
const moonIcon = document.getElementById("moonIcon");
const sunIcon = document.getElementById("sunIcon");
const mobileMoonIcon = document.getElementById("mobileMoonIcon");
const mobileSunIcon = document.getElementById("mobileSunIcon");
const modeLabel = document.getElementById("modeLabel");

function applyDarkMode(dark) {
    document.body.classList.toggle("dark-mode", dark);
    if (moonIcon) moonIcon.style.display = dark ? "none" : "inline-block";
    if (sunIcon) sunIcon.style.display = dark ? "inline-block" : "none";
    if (mobileMoonIcon) mobileMoonIcon.style.display = dark ? "none" : "inline-block";
    if (mobileSunIcon) mobileSunIcon.style.display = dark ? "inline-block" : "none";
    if (modeLabel) modeLabel.textContent = dark ? "Light Mode" : "Dark Mode";
    localStorage.setItem("darkMode", dark ? "1" : "0");
}

applyDarkMode(localStorage.getItem("darkMode") === "1");

document.getElementById("modeBtn")?.addEventListener("click", () => {
    applyDarkMode(!document.body.classList.contains("dark-mode"));
});
document.getElementById("mobileModeBtn")?.addEventListener("click", () => {
    applyDarkMode(!document.body.classList.contains("dark-mode"));
});

// = COLOR THEME Box   =
const colorOptionsBoxHTML = `
    <div class="color-options-box" id="colorOptionsBox">
        <div class="color-opt" data-color="default" style="background: linear-gradient(135deg, #2563eb, #8b5cf6);"></div>
        <div class="color-opt" data-color="pink" style="background: linear-gradient(135deg, #db2777, #f472b6);"></div>
        <div class="color-opt" data-color="orange" style="background: linear-gradient(135deg, #ea580c, #fb923c);"></div>
        <div class="color-opt" data-color="green" style="background: linear-gradient(135deg, #059669, #34d399);"></div>
        <div class="color-opt" data-color="purple" style="background: linear-gradient(135deg, #7c3aed, #a78bfa);"></div>
        <div class="color-opt" data-color="red" style="background: linear-gradient(135deg, #dc2626, #f87171);"></div>
    </div>
`;
document.body.insertAdjacentHTML('beforeend', colorOptionsBoxHTML);

const colorOptionsBox = document.getElementById('colorOptionsBox');

const themeMapColors = {
    'default': 'default',
    'pink': 'pink-theme',
    'orange': 'orange-theme',
    'green': 'green-theme',
    'purple': 'purple-theme',
    'red': 'red-theme'
};

function applyThemeFromColor(colorName) {
    document.body.classList.remove('pink-theme', 'orange-theme', 'green-theme', 'purple-theme', 'red-theme');
    if (colorName !== 'default') {
        document.body.classList.add(themeMapColors[colorName]);
    }
    localStorage.setItem('selectedColor', colorName);
}

const savedColor = localStorage.getItem('selectedColor') || 'default';
applyThemeFromColor(savedColor);

function toggleColorBox() {
    colorOptionsBox.classList.toggle('open');
}

function closeColorBox() {
    colorOptionsBox.classList.remove('open');
}

document.getElementById("colorBtn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleColorBox();
});

document.getElementById("mobileColorBtn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleColorBox();
});

document.querySelectorAll('.color-opt').forEach(opt => {
    opt.addEventListener('click', (e) => {
        e.stopPropagation();
        const color = opt.dataset.color;
        applyThemeFromColor(color);
        closeColorBox();
    });
});

document.addEventListener('click', (e) => {
    if (!colorOptionsBox.contains(e.target) && 
        e.target !== document.getElementById("colorBtn") && 
        e.target !== document.getElementById("mobileColorBtn")) {
        closeColorBox();
    }
});

// = MOBILE MENU =
const hambToggle = document.getElementById("hambToggle");
const mobileNav = document.getElementById("mobileNav");
const mobileOverlay = document.getElementById("mobileOverlay");
const closeMenuBtn = document.getElementById("closeMenuBtn");

function openMenu() {
    hambToggle?.classList.add("active");
    mobileNav?.classList.add("open");
    mobileOverlay?.classList.add("open");
    document.body.style.overflow = "hidden";
}

function closeMenu() {
    hambToggle?.classList.remove("active");
    mobileNav?.classList.remove("open");
    mobileOverlay?.classList.remove("open");
    document.body.style.overflow = "";
}

hambToggle?.addEventListener("click", () => {
    mobileNav?.classList.contains("open") ? closeMenu() : openMenu();
});
closeMenuBtn?.addEventListener("click", closeMenu);
mobileOverlay?.addEventListener("click", closeMenu);
document.querySelectorAll(".mobile-link-item").forEach(a => a.addEventListener("click", closeMenu));

// = PROJECTS SWIPER =
const projectSwiper = new Swiper(".myProjectSwiper", {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    autoplay: {
        delay: 3800,
        disableOnInteraction: false,
    },
    pagination: { el: ".swiper-pagination", clickable: true },
    navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
    breakpoints: {
        640: { slidesPerView: 2 },
        1024: { slidesPerView: 3 }
    }
});

// = CONTACT FORM WITH SHAKE =
function shakeElement(element) {
    element.classList.add('shake-error');
    setTimeout(() => {
        element.classList.remove('shake-error');
    }, 400);
}

document.getElementById("sendBtn")?.addEventListener("click", function() {
    const name = document.getElementById("YourName");
    const email = document.getElementById("email");
    const message = document.getElementById("YourMessage");
    const nameErr = document.getElementById("nameError");
    const emailErr = document.getElementById("emailError");
    const msgErr = document.getElementById("msgError");

    let isValid = true;

    if (!name.value.trim()) {
        nameErr.style.display = "block";
        shakeElement(name);
        isValid = false;
    } else {
        nameErr.style.display = "none";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailRegex.test(email.value)) {
        emailErr.style.display = "block";
        shakeElement(email);
        isValid = false;
    } else {
        emailErr.style.display = "none";
    }

    if (!message.value.trim()) {
        msgErr.style.display = "block";
        shakeElement(message);
        isValid = false;
    } else {
        msgErr.style.display = "none";
    }

    if (isValid) {
        const whatsappUrl = "https://wa.me/923161825012?text=" +
            encodeURIComponent(`*Name:* ${name.value}\n*Email:* ${email.value}\n*Message:* ${message.value}`);
        window.open(whatsappUrl, "_blank");
        name.value = "";
        email.value = "";
        message.value = "";
    }
});

document.getElementById("YourName")?.addEventListener("input", function() {
    if (this.value.trim()) document.getElementById("nameError").style.display = "none";
});
document.getElementById("email")?.addEventListener("input", function() {
    if (this.value.trim()) document.getElementById("emailError").style.display = "none";
});
document.getElementById("YourMessage")?.addEventListener("input", function() {
    if (this.value.trim()) document.getElementById("msgError").style.display = "none";
});