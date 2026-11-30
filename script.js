// =====================
// ローディング画面
// =====================
const loadingScreen = document.getElementById('loadingScreen');

if (loadingScreen) {
  const video = loadingScreen.querySelector('video');
  video.addEventListener('ended', () => {
    loadingScreen.classList.add('hidden');
    setTimeout(() => loadingScreen.remove(), 500);
  });
}

// =====================
// ハンバーガー → バツ アニメーション
// =====================
const hamburger   = document.getElementById('hamburger');
const menuOverlay = document.getElementById('menuOverlay');

hamburger.addEventListener('click', () => {
  const isOpen = menuOverlay.classList.toggle('open');
  hamburger.classList.toggle('is-open', isOpen);
});

menuOverlay.addEventListener('click', function(e) {
  if (e.target === this) {
    menuOverlay.classList.remove('open');
    hamburger.classList.remove('is-open');
  }
});

// =====================
// ページ遷移 ディゾルブ
// =====================
document.querySelectorAll('a[href]').forEach(link => {
  link.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http')) return;
    e.preventDefault();
    document.body.style.transition = 'opacity 0.4s ease';
    document.body.style.opacity = '0';
    setTimeout(() => { window.location.href = href; }, 400);
  });
});

// =====================
// ホームスライドショー
// =====================
const slideshow = document.querySelector('.slideshow');

if (slideshow) {
  const NUM_PHOTOS = 30;
  const INTERVAL = 5000;
  const slides = [];

  for (let i = 1; i <= NUM_PHOTOS; i++) {
    const num = String(i).padStart(2, '0');
    const slide = document.createElement('div');
    slide.className = 'slide';
    const img = document.createElement('img');
    img.src = `images/gallery_image/photo_${num}.jpg`;
    img.alt = '';
    slide.appendChild(img);
    slideshow.appendChild(slide);
    slides.push(slide);
  }

  let current = 0;
  slides[0].classList.add('active');

  setInterval(() => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, INTERVAL);
}

// =====================
// ギャラリー（gallery.htmlのみ実行）
// =====================
const grid = document.getElementById('galleryGrid');

if (grid) {
  const NUM_PHOTOS = 30;
  const photoNums = [];

  for (let i = NUM_PHOTOS; i >= 1; i--) {
    const num = String(i).padStart(2, '0');
    photoNums.push(num);
    const el = document.createElement('div');
        el.className = 'gallery-item fade-in';
    const img = document.createElement('img');
    img.src = `images/gallery_image/photo_${num}.jpg`;
    img.alt = '';
    el.appendChild(img);
    el.addEventListener('click', () => openLightbox(photoNums.indexOf(num)));
    grid.appendChild(el);
  }

  let currentIndex = 0;

  function openLightbox(index) {
    currentIndex = index;
    const lightbox = document.getElementById('lightbox');
    const wrapper = lightbox.querySelector('.lb-wrapper');

    // 初回表示
    if (!lightbox.classList.contains('open')) {
      lightbox.innerHTML = '';

      const closeBtn = document.createElement('button');
      closeBtn.className = 'lb-close';
      closeBtn.textContent = '✕';
      closeBtn.addEventListener('click', () => lightbox.classList.remove('open'));

      const prevBtn = document.createElement('button');
      prevBtn.className = 'lb-prev';
      prevBtn.textContent = '‹';
      prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + photoNums.length) % photoNums.length;
        switchImage(currentIndex);
      });

      const nextBtn = document.createElement('button');
      nextBtn.className = 'lb-next';
      nextBtn.textContent = '›';
      nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % photoNums.length;
        switchImage(currentIndex);
      });

      const newWrapper = document.createElement('div');
      newWrapper.className = 'lb-wrapper';

      const img = document.createElement('img');
      img.className = 'lb-img';
      img.src = `images/gallery_image/photo_${photoNums[index]}.jpg`;
      img.alt = '';

      newWrapper.appendChild(img);
      lightbox.appendChild(closeBtn);
      lightbox.appendChild(prevBtn);
      lightbox.appendChild(newWrapper);
      lightbox.appendChild(nextBtn);
      lightbox.classList.add('open');
      return;
    }

    switchImage(index);
  }

  function switchImage(index) {
    const lightbox = document.getElementById('lightbox');
    const wrapper = lightbox.querySelector('.lb-wrapper');
    const oldImg = wrapper.querySelector('.lb-img');

    oldImg.style.opacity = '0';

    setTimeout(() => {
      oldImg.src = `images/gallery_image/photo_${photoNums[index]}.jpg`;
      oldImg.style.opacity = '1';
    }, 500);
  }

  document.getElementById('lightbox').addEventListener('click', function(e) {
    if (e.target === this) this.classList.remove('open');
  });

    // =====================
  // キーボード操作
  // =====================
  document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox.classList.contains('open')) return;

    if (e.key === 'ArrowRight') {
      currentIndex = (currentIndex + 1) % photoNums.length;
      switchImage(currentIndex);
    }
    if (e.key === 'ArrowLeft') {
      currentIndex = (currentIndex - 1 + photoNums.length) % photoNums.length;
      switchImage(currentIndex);
    }
    if (e.key === 'Escape') {
      lightbox.classList.remove('open');
    }
  });
}

// =====================
// カーソルカスタマイズ
// =====================
const cursor = document.createElement('div');
cursor.className = 'custom-cursor';
document.body.appendChild(cursor);

document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
});

document.querySelectorAll('a, button, .gallery-item').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
});

// =====================
// スクロールアニメーション
// =====================
const fadeEls = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

fadeEls.forEach(el => observer.observe(el));

// =====================
// スムーズスクロール（PCのみ）
// =====================
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let currentY = 0;
  let targetY = 0;

  window.addEventListener('wheel', (e) => {
    e.preventDefault();
    targetY += e.deltaY * 0.5;
    targetY = Math.max(0, Math.min(targetY, document.body.scrollHeight - window.innerHeight));
  }, { passive: false });

  function smoothScroll() {
    currentY += (targetY - currentY) * 0.08;
    window.scrollTo(0, currentY);
    requestAnimationFrame(smoothScroll);
  }

  smoothScroll();
}

