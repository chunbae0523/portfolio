// 1. 스크롤 등장 (AOS 라이브러리)
if (window.AOS) AOS.init({ duration: 500, offset: 40, once: true });
else document.querySelectorAll('[data-aos]').forEach(el => el.removeAttribute('data-aos'));

// 2. 햄버거 메뉴
const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');
function setMenu(open) {
  menu.classList.toggle('open', open);
  menuBtn.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
}
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

// 3. 탭 메뉴
const tabs = document.querySelectorAll('.tab');
tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(t => {
    const on = t === tab;
    t.classList.toggle('active', on);
    t.setAttribute('aria-selected', on);
    document.getElementById(t.dataset.target).classList.toggle('active', on);
  });
}));

// 4. 작품 모달
const modal = document.getElementById('modal');
document.querySelectorAll('.card').forEach(card => card.addEventListener('click', () => {
  const img = card.querySelector('img');
  document.getElementById('modalImg').src = img.src;
  document.getElementById('modalImg').alt = img.alt;
  document.getElementById('modalTitle').textContent = card.querySelector('strong').textContent;
  document.getElementById('modalText').textContent = card.dataset.detail;
  modal.showModal();
}));
document.getElementById('closeBtn').addEventListener('click', () => modal.close());
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });

// 움직임 줄이기 설정 확인
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 5. 직접 만든 애니메이션: 타이핑
const typing = document.getElementById('typing');
const message = typing.textContent;
if (!still) {
  let i = 0;
  typing.textContent = '';
  const timer = setInterval(() => {
    typing.textContent = message.slice(0, ++i);
    if (i >= message.length) clearInterval(timer);
  }, 80);
}

// 6. 직접 만든 애니메이션: 떠오르는 금가루 (마우스를 피해 움직임)
const canvas = document.getElementById('dust');
const ctx = canvas.getContext('2d');
const gold = getComputedStyle(document.documentElement).getPropertyValue('--gold').trim();
let dots = [];
const mouse = { x: -999, y: -999 };
function resize() {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
  dots = Array.from({ length: Math.min(60, canvas.width / 20) }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.8 + 0.4,
    speed: Math.random() * 0.4 + 0.1
  }));
}
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dots.forEach(d => {
    d.y -= d.speed;
    const dx = d.x - mouse.x, dy = d.y - mouse.y;
    const dist = Math.hypot(dx, dy);
    if (dist > 0 && dist < 100) { d.x += dx / dist; d.y += dy / dist; }
    if (d.y < 0) { d.y = canvas.height; d.x = Math.random() * canvas.width; }
    ctx.fillStyle = gold;
    ctx.globalAlpha = d.r / 4;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    ctx.fill();
  });
  if (!still) requestAnimationFrame(draw);
}
window.addEventListener('resize', () => { resize(); if (still) draw(); });
canvas.parentElement.addEventListener('mousemove', e => {
  const box = canvas.getBoundingClientRect();
  mouse.x = e.clientX - box.left;
  mouse.y = e.clientY - box.top;
});
resize();
draw();
