
document.addEventListener('DOMContentLoaded', function() {


  const slides = document.querySelector('.slides');
  const images = document.querySelectorAll('.slides img');
  const prevBtn = document.querySelector('.prev');
  const nextBtn = document.querySelector('.next');
  const dotsContainer = document.querySelector('.dots');

  let index = 0;

  images.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.addEventListener('click', () => showSlide(i));
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll('span');

  function showSlide(i) {
    index = (i + images.length) % images.length;
    slides.style.transform = `translateX(${-index * 100}%)`;
    dots.forEach(dot => dot.classList.remove('active'));
    dots[index].classList.add('active');
  }

  function nextSlide() { showSlide(index + 1); }
  function prevSlide() { showSlide(index - 1); }

  nextBtn.addEventListener('click', nextSlide);
  prevBtn.addEventListener('click', prevSlide);

  // Auto play cada 4s
  setInterval(nextSlide, 4000);

  // Inicializar
  showSlide(0);

  /* ----------------
     Mobile hamburger
     ---------------- */
  (function(){
    const hamburger = document.getElementById('hamburgerBtn');
    const mobileMenu = document.getElementById('mobile-menu');
    const overlay = document.getElementById('menuOverlay');
    const body = document.body;

    function openMenu(){
      hamburger.classList.add('is-active');
      hamburger.setAttribute('aria-expanded','true');
      mobileMenu.classList.add('open');
      mobileMenu.setAttribute('aria-hidden','false');
      overlay.classList.add('active');
      overlay.style.display = 'block';
      body.classList.add('no-scroll');
      setTimeout(()=> overlay.style.opacity = '1', 10);
    }
    function closeMenu(){
      hamburger.classList.remove('is-active');
      hamburger.setAttribute('aria-expanded','false');
      mobileMenu.classList.remove('open');
      mobileMenu.setAttribute('aria-hidden','true');
      overlay.classList.remove('active');
      overlay.style.opacity = '0';
      setTimeout(()=> overlay.style.display = '', 220);
      body.classList.remove('no-scroll');
    }

    hamburger.addEventListener('click', ()=> {
      const expanded = hamburger.getAttribute('aria-expanded') === 'true';
      if(expanded) closeMenu(); else openMenu();
    });

    overlay.addEventListener('click', closeMenu);
    window.addEventListener('keydown', (e) => { if(e.key === 'Escape') closeMenu(); });
    mobileMenu.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', () => { closeMenu(); });
    });
    window.addEventListener('resize', () => { if(window.innerWidth > 720) closeMenu(); });
  })();


  (function(){
    const btn = document.getElementById('readMoreBtn');
    const txt = document.getElementById('extraText');

    if (btn && txt) {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        if(expanded){
          btn.setAttribute('aria-expanded','false');
          txt.setAttribute('aria-hidden','true');
          txt.classList.remove('show');
          btn.textContent = 'Leer más';
        } else {
          btn.setAttribute('aria-expanded','true');
          txt.setAttribute('aria-hidden','false');
          txt.classList.add('show');
          btn.textContent = 'Leer menos';
        }
      });
    }
  })();


  /* ----------------
    Carousel
     ---------------- */
  (function(){
    const images = [
      {src:'https://picsum.photos/id/1011/1400/800', alt:'Pintura 1'},
      {src:'https://picsum.photos/id/1015/1400/800', alt:'Pintura 2'},
      {src:'https://picsum.photos/id/1018/1400/800', alt:'Pintura 3'},
      {src:'https://picsum.photos/id/1021/1400/800', alt:'Pintura 4'}
    ];
    let idx = 0;
    let autoplay = true;
    const imgEl = document.getElementById('carouselImage');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const indicators = document.getElementById('carouselIndicators');
    let autoplayTimer = null;

    function renderIndicators(){
      indicators.innerHTML = '';
      images.forEach((_,i) => {
        const dot = document.createElement('div');
        dot.className = 'ind-dot' + (i===idx ? ' active' : '');
        dot.setAttribute('data-index', String(i));
        dot.addEventListener('click', ()=> { goTo(i); resetAuto(); });
        indicators.appendChild(dot);
      });
    }

    function show(){
      imgEl.src = images[idx].src;
      imgEl.alt = images[idx].alt;
      Array.from(indicators.children).forEach((d,i)=> d.classList.toggle('active', i===idx));
    }

    function prev(){
      idx = (idx - 1 + images.length) % images.length;
      show();
    }
    function next(){
      idx = (idx + 1) % images.length;
      show();
    }
    function goTo(i){
      idx = (i + images.length) % images.length;
      show();
    }

    function startAuto(){
      if(autoplayTimer) clearInterval(autoplayTimer);
      autoplayTimer = setInterval(()=> next(), 4500);
    }
    function stopAuto(){
      if(autoplayTimer) clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
    function resetAuto(){
      stopAuto();
      startAuto();
    }

    (function addTouch(){
      let startX = 0, endX = 0;
      const el = document.getElementById('carouselCard');
      if (!el) return;
      el.addEventListener('touchstart', (e) => { startX = e.changedTouches[0].screenX; });
      el.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].screenX;
        const diff = endX - startX;
        if(Math.abs(diff) > 50){
          if(diff < 0) next(); else prev();
          resetAuto();
        }
      });
    })();

    if (prevBtn && nextBtn && indicators && imgEl) {
      prevBtn.addEventListener('click', ()=> { prev(); resetAuto(); });
      nextBtn.addEventListener('click', ()=> { next(); resetAuto(); });

      renderIndicators();
      show();
      startAuto();

      const card = document.getElementById('carouselCard');
      if (card) {
        card.addEventListener('mouseenter', stopAuto);
        card.addEventListener('mouseleave', startAuto);
      }
    }
  })();


  /* ----------------
     Smooth anchor scrolling fallback
     ---------------- */
  (function(){
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', function(e){
        const href = this.getAttribute('href');
        if(!href || href === '#') return;
        const target = document.querySelector(href);
        if(target){
          if(!('scrollBehavior' in document.documentElement.style)){
            e.preventDefault();
            const top = target.getBoundingClientRect().top + window.pageYOffset - 12;
            window.scrollTo({ top, behavior: 'smooth' });
          }
        }
      });
    });
  })();

});