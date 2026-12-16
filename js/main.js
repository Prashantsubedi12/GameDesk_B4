// =========================================
// GameDesk ONE ― 共通のJavaScript
// =========================================

// ---------- ≡ メニューの開閉（スマホ） ----------
const menuBtn = document.getElementById('menuBtn');
const gnav = document.getElementById('gnav');

function setMenu(open) {
  gnav.classList.toggle('is-open', open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
}

if (menuBtn && gnav) {
  menuBtn.addEventListener('click', () => {
    setMenu(!gnav.classList.contains('is-open'));
  });

  // スマホではメニューをトップの各セクションへのリンクにする（PCは別ページへ）
  const isSP = () => window.matchMedia('(max-width: 767px)').matches;
  gnav.querySelectorAll('a[data-sp]').forEach((link) => {
    link.addEventListener('click', (e) => {
      if (!isSP()) return;
      const target = document.querySelector(link.dataset.sp);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        setMenu(false);
      }
    });
  });
}

// ---------- 写真スライダー（リード） ----------
const slider = document.getElementById('slider');
const dots = document.querySelectorAll('#dots button');

if (slider && dots.length) {
  const goTo = (i) => {
    const n = (i + dots.length) % dots.length;
    slider.scrollTo({ left: slider.clientWidth * n, behavior: 'smooth' });
  };
  const current = () => Math.round(slider.scrollLeft / slider.clientWidth);

  // 点を押したら、その写真へ
  dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));

  // ‹ › ボタン（PC）
  document.getElementById('prev')?.addEventListener('click', () => goTo(current() - 1));
  document.getElementById('next')?.addEventListener('click', () => goTo(current() + 1));

  // スワイプしたら、点の表示を合わせる
  slider.addEventListener('scroll', () => {
    const i = current();
    dots.forEach((dot, k) => dot.setAttribute('aria-current', k === i ? 'true' : 'false'));
  });
}

// ---------- 購入ページ：数量と購入ボタン ----------
const qtyOut = document.getElementById('qty');
if (qtyOut) {
  const PRICE = 16800;
  const total = document.getElementById('total');
  const buyBtn = document.getElementById('buyBtn');
  const update = (n) => {
    qtyOut.value = n;
    const yen = (PRICE * n).toLocaleString('ja-JP');
    total.textContent = yen;
    buyBtn.textContent = `購入する（${yen}円）`;
  };
  document.getElementById('minus').addEventListener('click', () => update(Math.max(1, Number(qtyOut.value) - 1)));
  document.getElementById('plus').addEventListener('click', () => update(Math.min(5, Number(qtyOut.value) + 1)));

  // 見本ページなので、実際の決済はしない
  document.getElementById('buyForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const pay = document.querySelector('input[name="pay"]:checked').value;
    document.getElementById('buyMsg').textContent = `「${pay}」が選ばれました。このページは見本のため、実際の決済は行いません。`;
  });
}

// ---------- 写真を大きく見る（ライトボックス） ----------
// main の中の画像を押すと、画面いっぱいに大きく開く。✕・Escキー・まわりの暗い所で閉じる。
// （リンクの中の画像は、押すとページを移動するので対象にしない）
const zoomImgs = [...document.querySelectorAll('main img')].filter((img) => !img.closest('a'));

if (zoomImgs.length) {
  const lb = document.createElement('dialog');
  lb.className = 'lightbox';
  lb.setAttribute('aria-label', '写真の拡大表示');
  lb.innerHTML = `
    <button type="button" class="lightbox__close" aria-label="閉じる" autofocus>✕</button>
    <img alt="">
    <p class="lightbox__caption"></p>`;
  document.body.appendChild(lb);

  const bigImg = lb.querySelector('img');
  const caption = lb.querySelector('.lightbox__caption');

  const openLightbox = (img) => {
    bigImg.src = img.currentSrc || img.src;
    bigImg.alt = img.alt;
    caption.textContent = img.alt;
    lb.showModal();                         // 開く（Escキーで閉じる・フォーカスも自動）
    document.body.style.overflow = 'hidden'; // うしろのページが動かないようにする
  };

  lb.addEventListener('close', () => { document.body.style.overflow = ''; });
  lb.querySelector('.lightbox__close').addEventListener('click', () => lb.close());
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); }); // 暗い所を押しても閉じる

  zoomImgs.forEach((img) => {
    img.classList.add('zoomable');
    img.tabIndex = 0;                        // キーボードでも選べるように
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', '大きく見る：' + (img.alt || '写真'));
    img.addEventListener('click', () => openLightbox(img));
    img.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(img); }
    });
  });
}
