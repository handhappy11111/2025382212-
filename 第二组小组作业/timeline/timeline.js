/* 时间线节点数据 */
const nodes = [
    { year: "2019", title: "项目启程", desc: "从最初的创意构想出发，确立暗色霓虹的视觉方向。" },
    { year: "2021", title: "框架成型", desc: "完成基础交互框架与响应式布局，站点雏形初现。" },
    { year: "2023", title: "体验升级", desc: "引入粒子背景与动效层次，整体沉浸感显著提升。" },
    { year: "2025", title: "模块拆分", desc: "画廊、面板、轨迹、终端四个模块独立成站。" },
    { year: "2026", title: "星云集结", desc: "四方站点汇聚为同一套数字星云，持续迭代优化。" }
];

/* 主页：时间线 */
const timeline = document.getElementById("timeline");
if (timeline) {
    nodes.forEach(n => {
        const node = document.createElement("a");
        node.className = "node reveal";
        node.href = "timeline-report.html?year=" + n.year;
        node.innerHTML =
            '<div class="year">' + n.year + '</div>' +
            '<h3>' + n.title + '</h3>' +
            '<p>' + n.desc + '</p>';
        timeline.appendChild(node);
    });
}

/* 二级页：卡片墙 */
const milestones = document.getElementById("milestones");
if (milestones) {
    nodes.forEach(n => {
        const m = document.createElement("a");
        m.className = "milestone reveal";
        m.href = "timeline-report.html?year=" + n.year;
        m.innerHTML =
            '<div class="year">' + n.year + '</div>' +
            '<h3>' + n.title + '</h3>' +
            '<p>' + n.desc + '</p>';
        milestones.appendChild(m);
    });
}

/* 三级页：报告详情 */
const report = document.getElementById("report");
if (report) {
    const year = new URLSearchParams(location.search).get("year") || "2026";
    const n = nodes.find(x => x.year === year) || nodes[nodes.length - 1];
    report.innerHTML =
        "<h1>" + n.year + " · " + n.title + "</h1>" +
        '<p class="meta">星航轨迹年度记录</p>' +
        '<div class="report-block"><h3>阶段回顾</h3><p>' + n.desc + '</p></div>' +
        '<div class="report-block"><h3>关键成果</h3><p>在这一阶段，团队围绕视觉、交互与内容层次持续打磨，形成了可复用的模块与统一的设计语言，为后续扩展打下基础。</p></div>' +
        '<div class="report-block"><h3>下一步方向</h3><p>继续丰富页面层次与动效细节，保持暗色霓虹风格一致，让每个子站拥有更完整的浏览路径。</p></div>';
}

/* 滚动渐显 */
const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add("visible");
            observer.unobserve(e.target);
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
//（注：内容由AI生成）
