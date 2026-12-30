// ===== 1. DỮ LIỆU: sửa danh sách bài dạy tại đây =====
const lessons = [
  { mon: "Toán", lop: 6, ten: "Mái che có trục đối xứng", sp: "Mô hình mái che" },
  { mon: "Toán", lop: 7, ten: "Hộp quà hình lăng trụ đứng", sp: "Hộp quà" },
  { mon: "Toán", lop: 8, ten: "Diều hình thoi", sp: "Con diều" },
  { mon: "Toán", lop: 9, ten: "Đo chiều cao cột cờ", sp: "Giác kế tự làm" },
  { mon: "KHTN", lop: 6, ten: "Lọc nước đơn giản", sp: "Bình lọc nước" },
  { mon: "KHTN", lop: 7, ten: "Cách âm cho phòng học", sp: "Mô hình nhà cách âm" },
  { mon: "KHTN", lop: 8, ten: "Lực đẩy Archimedes", sp: "Thuyền chở hàng" },
  { mon: "KHTN", lop: 9, ten: "Mạch điện trong nhà", sp: "Đèn ngủ" },
  { mon: "Công nghệ", lop: 6, ten: "Tái chế vải cũ", sp: "Túi vải" },
  { mon: "Công nghệ", lop: 8, ten: "Cơ cấu truyền chuyển động", sp: "Mô hình cầu nâng" },
  { mon: "Tin học", lop: 7, ten: "Bảng tính quản lí quỹ lớp", sp: "Tệp bảng tính" },
  { mon: "Tin học", lop: 8, ten: "Trò chơi ôn tập", sp: "Trò chơi Scratch" }
];
const WORD_FILE = "tai-lieu/phieu-hoc-tap-mau.docx"; // file chung; bài có file riêng thì thêm file: "tai-lieu/ten.docx"

const $ = (id) => document.getElementById(id);

// ===== 2. THẺ BÀI DẠY VÀ BỘ LỌC =====
const filter = { mon: "Tất cả", lop: "Tất cả" };

function renderLessons() {
  const list = lessons.filter((l) =>
    (filter.mon === "Tất cả" || l.mon === filter.mon) &&
    (filter.lop === "Tất cả" || "Lớp " + l.lop === filter.lop));
  $("lessonGrid").innerHTML = list.map((l) => `
    <article class="card">
      <span class="tag">${l.mon} · Lớp ${l.lop}</span>
      <h3>${l.ten}</h3>
      <p>Sản phẩm: ${l.sp}</p>
      <button class="btn btn-main" data-i="${lessons.indexOf(l)}">Xem</button>
      <a class="btn btn-accent" href="${l.file || WORD_FILE}" download>Word ↓</a>
    </article>`).join("") || "<p>Chưa có bài phù hợp.</p>";
}

function makeChips(boxId, key, values) {
  const box = $(boxId);
  ["Tất cả", ...values].forEach((v) => {
    const b = document.createElement("button");
    b.textContent = v;
    if (v === "Tất cả") b.className = "active";
    b.onclick = () => {
      filter[key] = v;
      box.querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
      renderLessons();
    };
    box.appendChild(b);
  });
}

const subjects = [...new Set(lessons.map((l) => l.mon))];
const grades = [...new Set(lessons.map((l) => l.lop))].sort((a, b) => a - b);
makeChips("subjectFilter", "mon", subjects);
makeChips("gradeFilter", "lop", grades.map((g) => "Lớp " + g));
renderLessons();

$("lessonGrid").addEventListener("click", (e) => {
  const i = e.target.dataset.i;
  if (i === undefined) return;
  const l = lessons[i];
  $("dlgTitle").textContent = l.ten;
  $("dlgMeta").textContent = `${l.mon} · Lớp ${l.lop}`;
  $("dlgBody").textContent = `Sản phẩm: ${l.sp}. Thêm mục tiêu, vật liệu và tiến trình dạy tại đây.`;
  $("lessonDialog").showModal();
});

// ===== 3. BỘ ĐẾM CHẠY SỐ =====
function countUp(el, target) {
  let n = 0;
  const timer = setInterval(() => {
    n += 1;
    el.textContent = n;
    if (n >= target) clearInterval(timer);
  }, 60);
}
countUp($("statLessons"), lessons.length);
countUp($("statSubjects"), subjects.length);
countUp($("statGrades"), grades.length);
document.querySelectorAll("[data-count]").forEach((el) => countUp(el, +el.dataset.count));

// ===== 4. HÌNH THOI KÉO ĐƯỢC =====
const S = 135, C = 160; // độ dài cạnh và tâm hình

function drawRhombus(angle) {
  const half = (angle * Math.PI) / 360;
  const p = S * Math.cos(half), q = S * Math.sin(half);
  const set = (id, attrs) => Object.entries(attrs).forEach(([k, v]) => $(id).setAttribute(k, v));
  set("poly", { points: `${C - p},${C} ${C},${C - q} ${C + p},${C} ${C},${C + q}` });
  set("diagAC", { x1: C - p, y1: C, x2: C + p, y2: C });
  set("diagBD", { x1: C, y1: C - q, x2: C, y2: C + q });
  set("handle", { cx: C, cy: C - q });
  set("tA", { x: C - p - 14, y: C });
  set("tB", { x: C, y: C - q - 21 });
  set("tC", { x: C + p + 14, y: C });
  set("tD", { x: C, y: C + q + 15 });
  $("angle").value = angle;
  $("angleText").textContent = angle === 90
    ? "Góc A = 90°: hình thoi trở thành hình vuông!"
    : `Kéo để đổi góc A = ${angle}°`;
}

$("angle").addEventListener("input", (e) => drawRhombus(+e.target.value));

let dragging = false;
$("handle").addEventListener("pointerdown", (e) => {
  dragging = true;
  $("handle").setPointerCapture(e.pointerId);
});
$("handle").addEventListener("pointerup", () => (dragging = false));
$("handle").addEventListener("pointercancel", () => (dragging = false));
$("handle").addEventListener("pointermove", (e) => {
  if (!dragging) return;
  const box = $("rhombus").getBoundingClientRect();
  const y = ((e.clientY - box.top) * 320) / box.height;
  const q = Math.min(Math.max(C - y, 0), S);
  const angle = Math.round((Math.asin(q / S) * 360) / Math.PI);
  drawRhombus(Math.min(Math.max(angle, 30), 150));
});
drawRhombus(60);

// ===== 5. KHUNG BÀI HỌC VÀ SAO CHÉP =====
function buildPlan() {
  const f = Object.fromEntries(new FormData($("planForm")));
  $("planOutput").textContent = `KHUNG BÀI HỌC STEM
Môn: ${f.mon} - Lớp ${f.lop}
Tên bài: ${f.bai || "..."}
Vấn đề thực tế: ${f.vande || "..."}
Sản phẩm: ${f.sanpham || "..."}
Tiêu chí: ${f.tieuchi || "..."}
Số tiết: ${f.sotiet || "..."}

5 hoạt động:
1. Xác định vấn đề
2. Kiến thức nền, đề xuất giải pháp
3. Lựa chọn giải pháp
4. Chế tạo, thử nghiệm
5. Chia sẻ, điều chỉnh`;
}
$("planForm").addEventListener("input", buildPlan);
$("planForm").addEventListener("submit", (e) => e.preventDefault());
buildPlan();

$("copyBtn").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("planOutput").textContent);
    $("copyBtn").textContent = "Đã sao chép ✓";
  } catch {
    $("copyBtn").textContent = "Hãy bôi đen và sao chép";
  }
  setTimeout(() => ($("copyBtn").textContent = "Sao chép"), 2000);
};

// ===== 6. BÀN TÍNH =====
const fmt = (n) => n.toLocaleString("vi-VN", { maximumFractionDigits: 1 });

function calculate() {
  const d1 = +$("d1").value, d2 = +$("d2").value;
  const edge = Math.hypot(d1 / 2, d2 / 2);
  $("kiteResult").textContent = d1 > 0 && d2 > 0
    ? `Diện tích: ${fmt((d1 * d2) / 2)} cm² · Khung viền: ${fmt(4 * edge)} cm`
    : "Nhập số lớn hơn 0.";
  const a = +$("side").value, extra = +$("extra").value;
  $("boxResult").textContent = a > 0 && extra >= 0
    ? `Giấy cần: ${fmt(6 * a * a * (1 + extra / 100))} cm² · Thể tích: ${fmt(a ** 3)} cm³`
    : "Nhập số hợp lệ.";
}
["d1", "d2", "side", "extra"].forEach((id) => $(id).addEventListener("input", calculate));
calculate();

// ===== 7. BẢNG TỰ KIỂM (lưu trên trình duyệt) =====
const tasks = [
  "Xác định yêu cầu cần đạt", "Nêu được vấn đề thực tế", "Sản phẩm rõ ràng",
  "Tiêu chí đo được", "Phiếu học tập đã in", "Vật liệu đủ cho các nhóm",
  "Đã làm thử sản phẩm", "Phân vai trong nhóm", "Nhắc quy tắc an toàn", "Có rubric đánh giá"
];
const KEY = "stem-checklist";
let done = [];
try { done = JSON.parse(localStorage.getItem(KEY)) || []; } catch {}

function renderChecklist() {
  $("checklist").innerHTML = tasks.map((t, i) =>
    `<li><label><input type="checkbox" value="${i}" ${done.includes(i) ? "checked" : ""}> ${t}</label></li>`).join("");
  $("checkCount").textContent = `${done.length}/${tasks.length}`;
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(done)); } catch {}
  $("checkCount").textContent = `${done.length}/${tasks.length}`;
}
$("checklist").addEventListener("change", (e) => {
  const i = +e.target.value;
  done = e.target.checked ? [...done, i] : done.filter((x) => x !== i);
  save();
});
$("clearBtn").onclick = () => { done = []; save(); renderChecklist(); };
renderChecklist();

// ===== 8. MENU TRÊN ĐIỆN THOẠI =====
$("menuBtn").onclick = () => {
  const open = $("menu").classList.toggle("open");
  $("menuBtn").setAttribute("aria-expanded", open);
};
$("menu").addEventListener("click", () => {
  $("menu").classList.remove("open");
  $("menuBtn").setAttribute("aria-expanded", "false");
});
