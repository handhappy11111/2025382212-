/* 画廊作品数据 */
const works = [
    { title: "晨曦光谱", desc: "青蓝渐变，流体光带在画面中缓缓铺展。", cat: "冷色", c1: "#22d3ee", c2: "#3b82f6" },
    { title: "紫雾深空", desc: "紫色渐变，星云团块带着朦胧的纵深层次。", cat: "紫色", c1: "#8b5cf6", c2: "#ec4899" },
    { title: "熔岩轨迹", desc: "暖橙渐变，流动线条如熔岩划过暗夜。", cat: "暖色", c1: "#f97316", c2: "#ef4444" },
    { title: "薄荷涟漪", desc: "青绿渐变，波纹层层向外柔和扩散。", cat: "冷色", c1: "#34d399", c2: "#22d3ee" },
    { title: "暮色金边", desc: "金紫渐变，光线折射出温暖的轮廓高光。", cat: "暖色", c1: "#f59e0b", c2: "#8b5cf6" },
    { title: "暗夜冰川", desc: "蓝灰渐变，冰面纹理在冷光下静静延伸。", cat: "紫色", c1: "#64748b", c2: "#22d3ee" }
];

/* 主页：网格渲染 */
const grid = document.getElementById("grid");
if (grid) {
    works.forEach((w, i) => {
        const item = document.createElement("a");
        item.className = "item";
        item.href = "gallery-detail.html?id=" + i;
        item.innerHTML =
            '<div class="thumb" style="background:linear-gradient(135deg,' + w.c1 + ',' + w.c2 + ')"></div>' +
            '<div class="overlay"><h3>' + w.title + '</h3><p>' + w.desc + '</p></div>';
        grid.appendChild(item);
    });
}

/* 二级页：筛选 + 列表 */
const list = document.getElementById("list");
const filters = document.getElementById("filters");

if (list) {
    const cats = ["全部", ...new Set(works.map(w => w.cat))];

    cats.forEach((c, idx) => {
        const btn = document.createElement("button");
        btn.className = "filter-btn" + (idx === 0 ? " active" : "");
        btn.textContent = c;
        btn.addEventListener("click", () => {
            filters.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            renderList(c);
        });
        filters.appendChild(btn);
    });

    function renderList(cat) {
        list.innerHTML = "";
        works.forEach((w, i) => {
            if (cat !== "全部" && w.cat !== cat) return;
            const item = document.createElement("a");
            item.className = "list-item";
            item.href = "gallery-detail.html?id=" + i;
            item.innerHTML =
                '<div class="thumb" style="background:linear-gradient(135deg,' + w.c1 + ',' + w.c2 + ')"></div>' +
                '<div class="body"><h3>' + w.title + '</h3><p>' + w.desc + '</p></div>';
            list.appendChild(item);
        });
    }
    renderList("全部");
}

/* 三级页：详情 */
const detail = document.getElementById("detail");
if (detail) {
    const id = Number(new URLSearchParams(location.search).get("id") || 0);
    const w = works[id] || works[0];
    const prev = (id - 1 + works.length) % works.length;
    const next = (id + 1) % works.length;

    detail.innerHTML =
        '<div class="detail-hero" style="background:linear-gradient(135deg,' + w.c1 + ',' + w.c2 + ')"></div>' +
        '<h1>' + w.title + '</h1>' +
        '<p class="meta">分类：' + w.cat + ' · 编号 0' + (id + 1) + '</p>' +
        '<p>' + w.desc + '</p>' +
        '<p>这件作品以双色渐变为主调，通过角度与明度的变化塑造层次，悬停与缩放交互强化了视觉焦点。整体风格保持暗色霓虹的统一语言。</p>' +
        '<div class="detail-nav">' +
            '<a href="gallery-detail.html?id=' + prev + '">← 上一件</a>' +
            '<a href="gallery-detail.html?id=' + next + '">下一件 →</a>' +
        '</div>';
}
//（注：内容由AI生成）
