// ≡ メニューの開閉（スマホ）
const menuBtn = document.getElementById('menuBtn');
const gnav = document.getElementById('gnav');

menuBtn.addEventListener('click', () => {
  const open = gnav.classList.toggle('is-open');
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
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
      gnav.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });
});