/* ===== 主页：指标卡片 ===== */
const metrics = [
    { label: "在线用户", value: 12840, unit: "人" },
    { label: "今日访问", value: 36520, unit: "次" },
    { label: "消息吞吐", value: 892, unit: "条/分" },
    { label: "运行时长", value: 126, unit: "天" }
];

const cards = document.getElementById("cards");

function animateValue(el, target) {
    const duration = 1200;
    const start = performance.now();
    function tick(now) {
        const p = Math.min((now - start) / duration, 1);
        el.childNodes[0].nodeValue = Math.floor(target * p) + " ";
        if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
}

if (cards) {
    metrics.forEach(m => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML =
            '<div class="label">' + m.label + '</div>' +
            '<div class="value" data-target="' + m.value + '">0 <span>' + m.unit + '</span></div>';
        cards.appendChild(card);
    });
    document.querySelectorAll(".value").forEach(el => animateValue(el, Number(el.dataset.target)));
}

/* ===== 主页：进度环 ===== */
const C = 2 * Math.PI * 50;
const rings = [
    { id: "ring1", valId: "ring1Val", percent: 68 },
    { id: "ring2", valId: "ring2Val", percent: 45 },
    { id: "ring3", valId: "ring3Val", percent: 82 }
];

window.addEventListener("load", () => {
    if (!document.getElementById("ring1")) return;
    rings.forEach(r => {
        const bar = document.getElementById(r.id);
        const val = document.getElementById(r.valId);
        bar.style.strokeDasharray = C;
        requestAnimationFrame(() => {
            bar.style.strokeDashoffset = C * (1 - r.percent / 100);
        });
        let cur = 0;
        const timer = setInterval(() => {
            cur += 2;
            if (cur >= r.percent) { cur = r.percent; clearInterval(timer); }
            val.textContent = cur + "%";
        }, 28);
    });
});

/* ===== 二级页：排行表格 ===== */
const tbody = document.getElementById("tbody");
if (tbody) {
    const rows = [
        { name: "在线用户", value: "12,840", change: "+12%", status: "稳定" },
        { name: "今日访问", value: "36,520", change: "+8%", status: "上升" },
        { name: "消息吞吐", value: "892", change: "-3%", status: "平稳" },
        { name: "存储占用", value: "82%", change: "+5%", status: "上升" }
    ];
    rows.forEach(r => {
        const tr = document.createElement("tr");
        tr.innerHTML =
            "<td>" + r.name + "</td><td>" + r.value + "</td><td>" + r.change + "</td><td>" + r.status + "</td>";
        tbody.appendChild(tr);
    });
}

/* ===== 三级页：柱状图 ===== */
const bars = document.getElementById("bars");
if (bars) {
    const data = [
        { name: "上午", val: 64 },
        { name: "午间", val: 45 },
        { name: "下午", val: 78 },
        { name: "夜间", val: 52 }
    ];
    data.forEach(d => {
        const row = document.createElement("div");
        row.className = "bar-row";
        row.innerHTML =
            '<span class="name">' + d.name + '</span>' +
            '<div class="bar-track"><div class="bar-fill" data-val="' + d.val + '"></div></div>' +
            '<span class="val">' + d.val + "%</span>";
        bars.appendChild(row);
    });
    window.addEventListener("load", () => {
        document.querySelectorAll(".bar-fill").forEach(f => {
            f.style.width = f.dataset.val + "%";
        });
    });
}
//（注：内容由AI生成）
