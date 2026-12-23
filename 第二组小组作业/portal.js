/* ===== 粒子背景 ===== */
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
let particles = [];

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 1.8 + 0.6;
    }
    update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(148, 197, 255, 0.7)";
        ctx.fill();
    }
}

function init() {
    particles = [];
    const n = Math.min(90, Math.floor(canvas.width / 16));
    for (let i = 0; i < n; i++) particles.push(new Particle());
}
init();
window.addEventListener("resize", init);

function connect() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const d = Math.sqrt(dx * dx + dy * dy);
            if (d < 120) {
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.strokeStyle = "rgba(139, 92, 246, " + (0.15 * (1 - d / 120)) + ")";
                ctx.stroke();
            }
        }
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    connect();
    requestAnimationFrame(animate);
}
animate();

/* ===== 光标光晕 ===== */
const glow = document.getElementById("glow");
window.addEventListener("mousemove", (e) => {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
});

/* ===== 滚动进度条 ===== */
const progress = document.getElementById("progress");
function onScroll() {
    const h = document.documentElement;
    const p = h.scrollTop / (h.scrollHeight - h.clientHeight);
    progress.style.width = (p * 100) + "%";
}
window.addEventListener("scroll", onScroll);
onScroll();

/* ===== 打字机 ===== */
const typeTarget = document.getElementById("typewriter");
const phrases = [
    "四个独立站点，四种视觉体验。",
    "暗色为底，霓虹为光，动效为魂。",
    "原生技术构建，轻快且富有层次。"
];
let phraseIdx = 0, charIdx = 0, deleting = false;

function type() {
    const cur = phrases[phraseIdx];
    typeTarget.textContent = cur.slice(0, charIdx);
    if (!deleting) {
        charIdx++;
        if (charIdx > cur.length) { deleting = true; setTimeout(type, 1600); return; }
    } else {
        charIdx--;
        if (charIdx === 0) { deleting = false; phraseIdx = (phraseIdx + 1) % phrases.length; }
    }
    setTimeout(type, deleting ? 40 : 80);
}
type();

/* ===== 数字递增 ===== */
function countUp(el) {
    const target = Number(el.dataset.count);
    const duration = 1200;
    const start = performance.now();
    function tick(now) {
        const p = Math.min((now - start) / duration, 1);
        el.textContent = Math.floor(target * p);
        if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
}

/* ===== 滚动渐显 + 递增触发 ===== */
const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add("visible");
            e.target.querySelectorAll("[data-count]").forEach(countUp);
            if (e.target.dataset.count) countUp(e.target);
            observer.unobserve(e.target);
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

/* ===== 移动端菜单 ===== */
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");
menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a =>
    a.addEventListener("click", () => navLinks.classList.remove("open"))
);

/* ===== 导航锚点高亮 ===== */
const sections = document.querySelectorAll("section[id]");
const linkMap = {};
navLinks.querySelectorAll("a").forEach(a => {
    linkMap[a.getAttribute("href").slice(1)] = a;
});
window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    Object.keys(linkMap).forEach(id => linkMap[id].classList.remove("active"));
    if (linkMap[current]) linkMap[current].classList.add("active");
});
//（注：内容由AI生成）
