/* ===== 主页：表单提交反馈 ===== */
const form = document.getElementById("form");
const tip = document.getElementById("tip");

if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !message) {
            tip.textContent = "请完整填写所有字段。";
            return;
        }
        tip.textContent = "谢谢你，" + name + "！讯息已在终端记录，我们会尽快回复。";
        form.reset();
    });
}

/* ===== 二级页：FAQ 手风琴 ===== */
const faq = document.getElementById("faq");
if (faq) {
    const items = [
        { q: "提交后多久能收到回复？", a: "一般会在 24 小时内回复，工作日响应速度更快，夜间留言会顺延至下一工作日处理。" },
        { q: "可以提交合作或项目提案吗？", a: "欢迎交流。请在留言中说明你的身份、合作方向与期望形式，我们会根据内容安排后续沟通。" },
        { q: "填写的信息会被如何使用？", a: "表单信息仅用于联络与回复，不会对外公开，也不会用于其他无关用途。" }
    ];

    items.forEach(it => {
        const item = document.createElement("div");
        item.className = "faq-item";
        item.innerHTML =
            '<button class="faq-q">' + it.q + '<span class="arrow">▼</span></button>' +
            '<div class="faq-a"><p>' + it.a + '</p></div>';
        faq.appendChild(item);

        const btn = item.querySelector(".faq-q");
        const ans = item.querySelector(".faq-a");
        btn.addEventListener("click", () => {
            const open = item.classList.contains("open");
            faq.querySelectorAll(".faq-item").forEach(x => {
                x.classList.remove("open");
                x.querySelector(".faq-a").style.maxHeight = null;
            });
            if (!open) {
                item.classList.add("open");
                ans.style.maxHeight = ans.scrollHeight + "px";
            }
        });
    });
}

/* ===== 三级页：团队卡片 ===== */
const team = document.getElementById("team");
if (team) {
    const members = [
        { name: "林晓", role: "视觉设计", initial: "林" },
        { name: "陈默", role: "前端开发", initial: "陈" },
        { name: "苏禾", role: "内容策划", initial: "苏" },
        { name: "周舟", role: "运营维护", initial: "周" }
    ];
    members.forEach(m => {
        const card = document.createElement("div");
        card.className = "member";
        card.innerHTML =
            '<div class="avatar">' + m.initial + '</div>' +
            "<h3>" + m.name + "</h3><p>" + m.role + "</p>";
        team.appendChild(card);
    });
}
//（注：内容由AI生成）
