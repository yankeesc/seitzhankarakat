/* =========================================================
   Жеке сайт-портфолио — JavaScript (интерактивтілік)
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* 1. Ағымдағы бетті мәзірде белгілеу */
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html') ||
        currentPage === href.replace('.html', '')) {
      link.classList.add('active');
    }
  });

  /* 2. Мобильді мәзір (бургер) */
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('open');
      nav.classList.toggle('open');
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      burger.classList.remove('open');
      nav.classList.remove('open');
    }));
  }

  /* 3. Ашық / қараңғы режим (таңдау localStorage-та сақталады) */
  const themeBtn = document.getElementById('themeToggle');
  const applyTheme = (theme) => {
    document.body.classList.toggle('dark', theme === 'dark');
    if (themeBtn) themeBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
  };
  applyTheme(localStorage.getItem('theme') || 'light');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = document.body.classList.contains('dark') ? 'light' : 'dark';
      localStorage.setItem('theme', next);
      applyTheme(next);
    });
  }

  /* 4. Header көлеңкесі және «Жоғары» батырмасы */
  const header = document.querySelector('.header');
  const toTop = document.getElementById('toTop');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header && header.classList.toggle('scrolled', y > 20);
    toTop && toTop.classList.toggle('show', y > 400);
  });
  toTop && toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* 5. Айналдырған кезде элементтердің пайда болу анимациясы
        + дағдылар жолақтарының толуы */
  const show = (el) => {
    el.classList.add('visible');
    const fill = el.querySelector('.skill-fill');
    if (fill) fill.style.width = fill.dataset.level + '%';
  };
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        show(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1 });
    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(show);
  }

  /* 6. Басты беттегі «жазылып жатқан мәтін» эффектісі */
  const typing = document.querySelector('.typing');
  if (typing) {
    const words = JSON.parse(typing.dataset.words);
    let w = 0, c = 0, deleting = false;
    const tick = () => {
      const word = words[w];
      typing.textContent = word.slice(0, c);
      if (!deleting && c < word.length) c++;
      else if (deleting && c > 0) c--;
      else if (!deleting) { deleting = true; return setTimeout(tick, 1500); }
      else { deleting = false; w = (w + 1) % words.length; }
      setTimeout(tick, deleting ? 50 : 100);
    };
    tick();
  }

  /* 7. Портфолио сүзгісі */
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach(card => {
      card.classList.toggle('hide', f !== 'all' && card.dataset.category !== f);
    });
  }));

  /* 8. Байланыс формасын тексеру (демонстрациялық — серверге жібермейді) */
  const form = document.getElementById('contactForm');
  if (form) {
    const setState = (input, message) => {
      const group = input.parentElement;
      group.querySelector('.error').textContent = message;
      group.classList.toggle('invalid', !!message);
      group.classList.toggle('valid', !message);
      return !message;
    };
    const rules = {
      name: v => v.length < 2 ? 'Атыңызды енгізіңіз (кемінде 2 таңба)' : '',
      email: v => !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? 'Электрондық поштаны дұрыс енгізіңіз' : '',
      message: v => v.length < 10 ? 'Хабарлама кемінде 10 таңбадан тұруы керек' : ''
    };
    Object.keys(rules).forEach(id => {
      const el = document.getElementById(id);
      el.addEventListener('input', () => setState(el, rules[id](el.value.trim())));
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let ok = true;
      Object.keys(rules).forEach(id => {
        const el = document.getElementById(id);
        if (!setState(el, rules[id](el.value.trim()))) ok = false;
      });
      const success = document.getElementById('formSuccess');
      if (ok) {
        success.classList.add('show');
        form.reset();
        form.querySelectorAll('.form-group').forEach(g => g.classList.remove('valid'));
        setTimeout(() => success.classList.remove('show'), 5000);
      } else {
        success.classList.remove('show');
      }
    });
  }

  /* 9. Футердегі ағымдағы жыл */
  document.querySelectorAll('.year').forEach(el => el.textContent = new Date().getFullYear());
});
