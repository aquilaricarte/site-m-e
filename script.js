/* ============================================================
   SCRIPT.JS — Homenagem Dia das Mães
   Animações: reveal on scroll, parallax suave, efeitos especiais
   ============================================================ */

'use strict';

/* ============================================================
   1. REVEAL ON SCROLL
   Detecta elementos com .reveal-up / .reveal-left / .reveal-right
   e adiciona .visible quando entram na viewport
   ============================================================ */
function initReveal() {
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  if (!revealEls.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Não observa mais após revelar (animação de entrada = uma vez)
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,        // elemento aparece 12% antes de animar
      rootMargin: '0px 0px -60px 0px', // margem de segurança no fundo
    }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* ============================================================
   2. PARALLAX SUAVE
   Move os .parallax-bg em sentido contrário ao scroll
   criando profundidade cinematográfica
   ============================================================ */
function initParallax() {
  const sections   = document.querySelectorAll('.parallax-section');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!sections.length || prefersReducedMotion) return;

  let ticking = false;

  function updateParallax() {
    sections.forEach((section) => {
      const bg   = section.querySelector('.parallax-bg');
      if (!bg) return;

      const rect     = section.getBoundingClientRect();
      const viewH    = window.innerHeight;

      // Só calcula quando a seção está visível
      if (rect.bottom < 0 || rect.top > viewH) return;

      // Progresso de 0 (topo chegando) a 1 (saindo pelo topo)
      const progress = (viewH - rect.top) / (viewH + rect.height);

      // Deslocamento máximo de ±8% da altura da seção
      const offset   = (progress - 0.5) * -14;

      bg.style.transform = `translateY(${offset}%)`;
    });

    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }, { passive: true });

  updateParallax(); // chamada inicial
}

/* ============================================================
   3. HERO — animação de entrada ao carregar
   ============================================================ */
function initHero() {
  const heroBg = document.querySelector('.hero__bg');
  if (!heroBg) return;

  // Pequeno zoom in suave na imagem do hero ao carregar
  requestAnimationFrame(() => {
    setTimeout(() => {
      heroBg.style.transform = 'scale(1)';
    }, 200);
  });
}

/* ============================================================
   4. SCROLL INDICATOR — some ao rolar
   ============================================================ */
function initScrollIndicator() {
  const indicator = document.querySelector('.scroll-indicator');
  if (!indicator) return;

  let gone = false;

  window.addEventListener('scroll', () => {
    if (gone) return;
    if (window.scrollY > 80) {
      indicator.style.opacity = '0';
      indicator.style.transition = 'opacity 0.6s ease';
      gone = true;
    }
  }, { passive: true });
}

/* ============================================================
   5. EFEITO FINAL — overlay de fade muito suave
   Ativado quando a seção final é visível em > 60%
   ============================================================ */
function initFinalEffect() {
  const finalSection = document.getElementById('final');
  if (!finalSection) return;

  const overlay = finalSection.querySelector('.final-fade-overlay');
  if (!overlay) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio > 0.6) {
          // Fade-in bem leve — apenas para dar clima de fechamento
          setTimeout(() => {
            overlay.style.opacity = '0'; // permanece transparente por padrão
          }, 3000);
          observer.unobserve(finalSection);
        }
      });
    },
    { threshold: 0.6 }
  );

  observer.observe(finalSection);
}

/* ============================================================
   6. SMOOTH SCROLL — links internos com aceleração suave
   ============================================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id     = link.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/* ============================================================
   7. LAZY LOAD de imagens — fallback gracioso
   Caso a imagem não exista, aplica um gradiente sutil
   ============================================================ */
function initImageFallbacks() {
  const imgs = document.querySelectorAll('img');

  imgs.forEach((img) => {
    img.addEventListener('error', () => {
      img.style.display = 'none';

      // Cria um placeholder com o gradiente da paleta
      const placeholder = document.createElement('div');
      placeholder.style.cssText = `
        width: 100%;
        height: 100%;
        min-height: 300px;
        background: linear-gradient(135deg, #e8ddd5 0%, #c9d6df 50%, #d4bfb5 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
      `;

      // Ícone sutil
      const icon = document.createElement('span');
      icon.textContent = '♡';
      icon.style.cssText = `
        font-size: 2rem;
        color: rgba(123, 75, 58, 0.3);
        letter-spacing: 0.1em;
      `;

      placeholder.appendChild(icon);

      if (img.parentNode) {
        img.parentNode.appendChild(placeholder);
      }
    });

    // Background image fallback (divs com background-image)
  });
}

/* ============================================================
   8. PARALLAX SUTIL NO TEXTO DO HERO (mouse tracking)
   Efeito delicado de profundidade ao mover o mouse
   ============================================================ */
function initHeroMouseParallax() {
  const heroContent = document.querySelector('.hero__content');
  if (!heroContent) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  // Só em desktop
  if (window.innerWidth < 768) return;

  let mouseX = 0, mouseY = 0;
  let curX   = 0, curY   = 0;

  document.addEventListener('mousemove', (e) => {
    const hw = window.innerWidth  / 2;
    const hh = window.innerHeight / 2;
    mouseX = (e.clientX - hw) / hw;
    mouseY = (e.clientY - hh) / hh;
  });

  function animateHero() {
    // Interpolação suave (lerp)
    curX += (mouseX - curX) * 0.05;
    curY += (mouseY - curY) * 0.05;

    heroContent.style.transform = `translate(${curX * 8}px, ${curY * 5}px)`;
    requestAnimationFrame(animateHero);
  }

  animateHero();
}

/* ============================================================
   9. INDICADOR DE PROGRESSO — linha fina no topo
   (opcional, sutil)
   ============================================================ */
function initProgressBar() {
  const bar = document.createElement('div');
  bar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 0%;
    height: 2px;
    background: linear-gradient(to right, #7b4b3a, #c9d6df);
    z-index: 9999;
    transition: width 0.1s linear;
    opacity: 0.7;
  `;
  document.body.prepend(bar);

  window.addEventListener('scroll', () => {
    const scrolled  = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct       = maxScroll > 0 ? (scrolled / maxScroll) * 100 : 0;
    bar.style.width = `${pct}%`;
  }, { passive: true });
}

/* ============================================================
   10. MARK PHOTO SECTIONS as "in-view" para efeitos CSS
   ============================================================ */
function initPhotoSectionObserver() {
  const targets = document.querySelectorAll('.photo-fullscreen, .photo-vintage, .final-section');

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('in-view', entry.isIntersecting);
      });
    },
    { threshold: 0.1 }
  );

  targets.forEach((t) => obs.observe(t));
}

/* ============================================================
   INIT — executa tudo ao carregar o DOM
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initReveal();
  initParallax();
  initHero();
  initScrollIndicator();
  initFinalEffect();
  initSmoothScroll();
  initImageFallbacks();
  initHeroMouseParallax();
  initProgressBar();
  initPhotoSectionObserver();
});

/* Garante que o parallax inicia após resize */
window.addEventListener('resize', () => {
  if (window.innerWidth < 768) {
    // Remove mouse parallax em mobile (performance)
    const heroContent = document.querySelector('.hero__content');
    if (heroContent) heroContent.style.transform = '';
  }
}, { passive: true });
