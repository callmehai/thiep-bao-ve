/* Bé "Thư" — linh vật lá thư đội mũ tốt nghiệp, ngồi góc phải dưới.
   Câu thoại sửa ở LINES bên dưới. */
(() => {
  const START = new Date('2026-12-23T14:50:00+07:00');
  const to = (new URLSearchParams(location.search).get('to') || '').trim().slice(0, 40);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  const left = () => {
    const ms = START - Date.now();
    if (ms <= 0) return null;
    const d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4);
    return d > 0 ? `${d} ngày ${h} giờ` : h > 0 ? `${h} giờ ${m} phút` : `${m} phút`;
  };

  const LINES = {
    intro: [to ? `${to} ơi, bấm vào thư đi nè!` : 'Bấm vào thư đi nè!', 'Có thư cho bạn đó, mở ra xem đi!'],
    opened: [to ? `Yay! Gửi ${to} nè!` : 'Yay! Thư tới rồi nè!', 'Tèn ten! Thiệp mời đây ạ!'],
    card: ['Nhớ đến trước 15 phút nha!', 'Phòng AL-L401 đó, đừng đi lạc nhaa', 'Mang điện thoại đầy pin để chụp ảnh nha!'],
    count: [() => left() ? `Còn ${left()} nữa thôi!` : 'Tới giờ rồi, chạy lẹ!'],
    album: ['Ảnh xinh chưa nè?', 'Bấm vào ảnh để xem to nha'],
    thanks: ['Cảm ơn bạn nhiều lắm!', 'Hẹn gặp bạn hôm đó nha!'],
    click: [
      () => left() ? `Còn ${left()} nữa thôi!` : 'Hôm nay là ngày đó rồi!',
      'Sau 16:20 mình chụp ảnh cùng nhau nha!',
      'Không có thợ chụp đâu, thợ chụp chính là bạn đó!',
      'Nhớ sạc đầy pin điện thoại để chụp ảnh nha!',
      'Hải hồi hộp lắm đó, nhớ cổ vũ nha',
      'Mình là Thư, linh vật của thiệp nè!',
      'Bấm "Thêm vào lịch" cho khỏi quên nha',
      'Hihi, nhột quá!',
      'Đến sớm 15 phút để vào phòng nha!',
    ],
    wake: ['Ơ… mình đâu có ngủ!', 'Hả? Tới giờ chưa?'],
  };
  const pick = arr => { const x = arr[(Math.random() * arr.length) | 0]; return typeof x === 'function' ? x() : x; };

  /* ---------- CSS ---------- */
  const css = `
#thu{position:fixed;right:max(16px,env(safe-area-inset-right));bottom:max(12px,env(safe-area-inset-bottom));z-index:55;width:112px;height:112px;pointer-events:none}
#thu .t-btn{all:unset;display:block;width:100%;height:100%;pointer-events:auto;cursor:inherit;-webkit-tap-highlight-color:transparent}
#thu .t-btn:focus-visible{outline:2px solid #B3261E;outline-offset:2px;border-radius:12px}
#thu .t-jump,#thu .t-bob{width:100%;height:100%;transform-origin:50% 100%}
#thu .t-bob{animation:t-bob 2.4s ease-in-out infinite}
#thu svg{width:100%;height:100%;overflow:visible;filter:drop-shadow(0 4px 6px rgba(20,28,40,.28))}
#thu svg *{transform-box:fill-box}
#thu .t-arm-r{transform-origin:0% 50%}
#thu .t-arm-l{transform-origin:100% 50%}
#thu .t-cap{transform-origin:50% 100%}
#thu .t-tassel{transform-origin:0% 0%;animation:t-swing 3s ease-in-out infinite}
#thu .t-blink{transform-origin:50% 50%}
#thu .t-closed,#thu .t-sleepmouth{opacity:0}
#thu .t-cheek{transition:opacity .3s}
#thu.blink .t-blink{animation:t-blink .18s ease-in-out}
#thu.wave .t-arm-r{animation:t-wave .9s ease-in-out 2}
#thu.hop .t-jump{animation:t-hop .6s cubic-bezier(.3,.7,.4,1)}
#thu.tilt .t-cap{animation:t-tilt 1.1s ease-in-out}
#thu.squish .t-jump{animation:t-squish .35s ease-out}
#thu.shy .t-cheek{opacity:1}
#thu.sleep .t-bob{animation:t-breathe 3.6s ease-in-out infinite}
#thu.sleep .t-blink{opacity:0}
#thu.sleep .t-closed,#thu.sleep .t-sleepmouth{opacity:1}
#thu.sleep .t-mouth{opacity:0}
#thu.sleep .t-cap{transform:rotate(-12deg) translateY(1px)}
#thu .t-bubble{position:absolute;right:92px;bottom:104px;width:max-content;max-width:min(230px,62vw);background:#FBF8F1;color:#1E2B3F;border:2px solid #1E2B3F;border-radius:16px 16px 4px 16px;padding:9px 13px;font:600 14px/1.45 'Be Vietnam Pro',system-ui,sans-serif;box-shadow:0 8px 20px rgba(20,28,40,.25);opacity:0;transform:translateY(6px) scale(.9);transform-origin:100% 100%;transition:opacity .25s,transform .25s;pointer-events:none}
#thu .t-bubble.on{opacity:1;transform:none}
#thu .t-fx{position:absolute;pointer-events:none;font:700 15px/1 'Be Vietnam Pro',sans-serif;color:#EFE8DA;text-shadow:0 1px 2px rgba(0,0,0,.35)}
#thu .t-heart{animation:t-heart 1.2s ease-out forwards}
#thu .t-z{animation:t-z 2.4s ease-out forwards}
@keyframes t-bob{50%{transform:translateY(-3px) scaleY(1.02)}}
@keyframes t-breathe{50%{transform:scaleY(.96) scaleX(1.02)}}
@keyframes t-blink{50%{transform:scaleY(.1)}}
@keyframes t-wave{0%,100%{transform:rotate(0)}25%{transform:rotate(-55deg)}50%{transform:rotate(-25deg)}75%{transform:rotate(-55deg)}}
@keyframes t-hop{0%{transform:scale(1.08,.9)}35%{transform:translateY(-26px) scale(.95,1.06)}70%{transform:translateY(0) scale(1.06,.92)}100%{transform:none}}
@keyframes t-tilt{0%,100%{transform:none}30%{transform:rotate(-14deg) translate(-2px,-3px)}65%{transform:rotate(10deg) translate(1px,-2px)}}
@keyframes t-squish{40%{transform:scale(1.1,.86)}100%{transform:none}}
@keyframes t-swing{50%{transform:rotate(9deg)}}
@keyframes t-heart{from{opacity:1;transform:translate(0,0) scale(.6)}to{opacity:0;transform:translate(var(--hx),-70px) scale(1.2)}}
@keyframes t-z{from{opacity:0;transform:translate(0,0) scale(.6)}20%{opacity:1}to{opacity:0;transform:translate(22px,-46px) scale(1.25)}}
@media (max-width:560px){#thu{width:72px;height:72px}#thu .t-bubble{right:58px;bottom:68px;font-size:13px}}
@media (prefers-reduced-motion:reduce){#thu *{animation:none!important}}
body.lb-open #thu{opacity:0;visibility:hidden}
`;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  /* ---------- Hình ---------- */
  const NAVY = '#1E2B3F', CREAM = '#FBF8F1', RED = '#B3261E', PINK = '#E8A39B';
  const root = document.createElement('div');
  root.id = 'thu';
  root.innerHTML = `
<div class="t-bubble" role="status" aria-live="polite"></div>
<button class="t-btn" type="button" aria-label="Bé Thư, linh vật của thiệp. Bấm để nghe bé nói">
 <div class="t-jump"><div class="t-bob">
  <svg viewBox="0 0 96 96" aria-hidden="true">
   <ellipse cx="36" cy="86" rx="7" ry="4.2" fill="${CREAM}" stroke="${NAVY}" stroke-width="2.4"/>
   <ellipse cx="60" cy="86" rx="7" ry="4.2" fill="${CREAM}" stroke="${NAVY}" stroke-width="2.4"/>
   <g class="t-arm-l"><path d="M16 62 5 55" stroke="${NAVY}" stroke-width="8" stroke-linecap="round"/><path d="M16 62 5 55" stroke="${CREAM}" stroke-width="3.6" stroke-linecap="round"/></g>
   <g class="t-arm-r"><path d="M80 62 91 69" stroke="${NAVY}" stroke-width="8" stroke-linecap="round"/><path d="M80 62 91 69" stroke="${CREAM}" stroke-width="3.6" stroke-linecap="round"/></g>
   <rect x="14" y="36" width="68" height="48" rx="9" fill="${CREAM}" stroke="${NAVY}" stroke-width="3"/>
   <path d="M17 39 48 54 79 39" fill="none" stroke="${NAVY}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
   <circle cx="48" cy="54" r="4.6" fill="${RED}"/>
   <ellipse class="t-cheek" cx="27" cy="70" rx="5" ry="3.2" fill="${PINK}" opacity=".75"/>
   <ellipse class="t-cheek" cx="69" cy="70" rx="5" ry="3.2" fill="${PINK}" opacity=".75"/>
   <g class="t-look">
    <g class="t-blink">
     <ellipse cx="37" cy="64" rx="3.4" ry="4.3" fill="${NAVY}"/>
     <ellipse cx="59" cy="64" rx="3.4" ry="4.3" fill="${NAVY}"/>
     <circle cx="38.2" cy="62.4" r="1.2" fill="${CREAM}"/>
     <circle cx="60.2" cy="62.4" r="1.2" fill="${CREAM}"/>
    </g>
    <path class="t-closed" d="M33 65q4 3 8 0M55 65q4 3 8 0" fill="none" stroke="${NAVY}" stroke-width="2.2" stroke-linecap="round"/>
    <path class="t-mouth" d="M44 72q2 2.6 4 0q2 2.6 4 0" fill="none" stroke="${NAVY}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse class="t-sleepmouth" cx="48" cy="73" rx="2" ry="1.6" fill="${NAVY}"/>
   </g>
   <g class="t-cap">
    <rect x="34" y="26" width="28" height="11" rx="2" fill="${NAVY}" stroke="${CREAM}" stroke-width="1.8"/>
    <path d="M48 12 78 21 48 30 18 21Z" fill="${NAVY}" stroke="${CREAM}" stroke-width="1.8" stroke-linejoin="round"/>
    <g class="t-tassel"><path d="M48 21 72 23 72 33" fill="none" stroke="#D9B76A" stroke-width="1.8" stroke-linecap="round"/><circle cx="72" cy="35" r="2.6" fill="#D9B76A"/></g>
    <circle cx="48" cy="21" r="2" fill="#D9B76A"/>
   </g>
  </svg>
 </div></div>
</button>`;
  document.body.appendChild(root);

  const btn = root.querySelector('.t-btn'), bubble = root.querySelector('.t-bubble'), look = root.querySelector('.t-look');

  /* ---------- Hành động ---------- */
  let busy = false, sleeping = false, lastActive = Date.now(), bubbleTimer;
  const play = (cls, ms) => new Promise(res => {
    if (reduce.matches) return res();
    root.classList.remove(cls); void root.offsetWidth; root.classList.add(cls);
    setTimeout(() => { root.classList.remove(cls); res(); }, ms);
  });
  function say(text, ms = 3600) {
    if (!text) return;
    bubble.textContent = text;
    bubble.classList.add('on');
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => bubble.classList.remove('on'), ms);
  }
  function fx(kind, n) {
    if (reduce.matches) return;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.className = 't-fx ' + (kind === 'heart' ? 't-heart' : 't-z');
      if (kind === 'heart') {
        s.innerHTML = `<svg width="16" height="15" viewBox="-1 -1 16 15"><path d="M7 12.5S0 8.3 0 3.8A3.5 3.5 0 0 1 7 2a3.5 3.5 0 0 1 7 1.8C14 8.3 7 12.5 7 12.5z" fill="#E5544A" stroke="${CREAM}" stroke-width="1.2"/></svg>`;
        s.style.left = (34 + Math.random() * 28) + 'px'; s.style.top = '30px';
        s.style.setProperty('--hx', (Math.random() * 40 - 20) + 'px');
        s.style.animationDelay = (i * 0.12) + 's';
      } else {
        s.textContent = 'z'; s.style.fontSize = (15 + i * 4) + 'px';
        s.style.left = '66px'; s.style.top = '28px'; s.style.animationDelay = (i * 0.7) + 's';
      }
      s.addEventListener('animationend', () => s.remove());
      root.appendChild(s);
    }
  }
  const ACTS = [
    () => play('wave', 1800),
    () => play('hop', 600),
    () => play('tilt', 1100),
    () => { fx('heart', 3); return play('squish', 350); },
    () => { root.classList.add('shy'); return new Promise(r => setTimeout(() => { root.classList.remove('shy'); r(); }, 1500)); },
  ];
  async function act(i) {
    if (busy || sleeping) return;
    busy = true;
    await (i != null ? ACTS[i] : ACTS[(Math.random() * ACTS.length) | 0])();
    busy = false;
  }

  // chớp mắt
  (function blinkLoop() {
    setTimeout(() => { if (!sleeping) play('blink', 180); blinkLoop(); }, 2500 + Math.random() * 3000);
  })();
  // trò ngẫu nhiên
  (function idleLoop() {
    setTimeout(() => { if (!document.hidden) act(); idleLoop(); }, 7000 + Math.random() * 6000);
  })();

  // ngủ gật khi không ai đụng tới
  let zTimer;
  function sleep() {
    if (sleeping || reduce.matches) return;
    sleeping = true; root.classList.add('sleep'); bubble.classList.remove('on');
    fx('z', 3); zTimer = setInterval(() => fx('z', 3), 2600);
  }
  function wake(talk) {
    lastActive = Date.now();
    if (!sleeping) return;
    sleeping = false; root.classList.remove('sleep'); clearInterval(zTimer);
    play('hop', 600);
    if (talk) say(pick(LINES.wake), 2600);
  }
  setInterval(() => { if (Date.now() - lastActive > 25000 && !document.hidden) sleep(); }, 2000);
  ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(ev => addEventListener(ev, () => wake(true), { passive: true }));

  // mắt nhìn theo chuột
  let raf = 0;
  addEventListener('pointermove', e => {
    if (sleeping && Date.now() - lastActive > 1500) wake(true); else lastActive = Date.now();
    if (raf || reduce.matches) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const r = btn.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * 0.66);
      const len = Math.hypot(dx, dy) || 1, k = Math.min(1, len / 300);
      look.style.transform = `translate(${(dx / len * 2.6 * k).toFixed(2)}px,${(dy / len * 2 * k).toFixed(2)}px)`;
    });
  }, { passive: true });

  // bấm vào bé
  btn.addEventListener('click', e => {
    e.stopPropagation();
    if (sleeping) { wake(true); return; }
    say(pick(LINES.click));
    fx('heart', 4);
    busy = false;
    play('hop', 600);
  });
  btn.addEventListener('pointerenter', () => root.classList.add('shy'));
  btn.addEventListener('pointerleave', () => root.classList.remove('shy'));

  // nói theo từng phần trang
  const env = document.getElementById('envelope');
  let introTimer = setTimeout(() => { say(pick(LINES.intro), 4200); act(0); }, 2200);
  if (env) env.addEventListener('click', () => {
    clearTimeout(introTimer);
    setTimeout(() => { say(pick(LINES.opened)); act(1); }, reduce.matches ? 200 : 2400);
    setTimeout(watchSections, 6000);
  });
  function watchSections() {
    if (!('IntersectionObserver' in window)) return;
    const map = [['.card', 'card'], ['.count', 'count'], ['#album', 'album'], ['.thanks', 'thanks']];
    const seen = new Set();
    const io = new IntersectionObserver(es => es.forEach(en => {
      const key = en.target.dataset.thuKey;
      if (!en.isIntersecting || seen.has(key) || sleeping) return;
      seen.add(key); say(pick(LINES[key]));
    }), { threshold: .45 });
    map.forEach(([sel, key]) => { const el = document.querySelector(sel); if (el) { el.dataset.thuKey = key; io.observe(el); } });
  }

  // ẩn khi đang xem ảnh to
  const lb = document.getElementById('lightbox');
  if (lb) new MutationObserver(() => document.body.classList.toggle('lb-open', lb.classList.contains('on'))).observe(lb, { attributes: true, attributeFilter: ['class'] });

  window.thu = { say, act, sleep, wake }; // tiện để thử trong console
})();
