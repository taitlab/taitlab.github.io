/**
 * TaitLab 轻量交互动效
 * 1. 滚动渐入：.fade-in 元素进入视口时添加 .visible
 * 2. 滚动进度条：顶部实时反馈阅读进度
 * 3. 导航高亮：根据当前区块自动激活对应链接
 * 4. Header 阴影：滚动后添加悬浮感
 *
 * 所有新增元素均通过 JS 动态注入，不修改 HTML 内容。
 */
(function () {
  'use strict';

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- 1. 滚动渐入 ----------
  if (reducedMotion) {
    document.querySelectorAll('.fade-in').forEach(function (el) {
      el.classList.add('visible');
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.fade-in').forEach(function (el) {
      observer.observe(el);
    });
  }

  // ---------- 2. 滚动进度条 ----------
  var progress = document.createElement('div');
  progress.className = 'scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  var bar = document.createElement('div');
  bar.className = 'scroll-progress-bar';
  progress.appendChild(bar);
  document.body.appendChild(progress);

  var header = document.querySelector('.site-header');

  // ---------- 3. 导航高亮 ----------
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="/#"], .site-nav a[href^="#"]'));
  var sections = [];
  navLinks.forEach(function (link) {
    var href = link.getAttribute('href');
    var id = href.indexOf('#') >= 0 ? href.split('#')[1] : '';
    if (!id) return;
    var sec = document.getElementById(id);
    if (sec) sections.push({ link: link, el: sec });
  });

  function setActiveLink(id) {
    navLinks.forEach(function (l) {
      var href = l.getAttribute('href') || '';
      var same = href.charAt(0) === '#' ? href.slice(1) : href.split('#')[1] || '';
      if (same === id) {
        l.classList.add('active');
      } else if (same) {
        // 不清除项目页里手动设置的 active（无对应 section 的链接）
        if (document.getElementById(same)) {
          l.classList.remove('active');
        }
      }
    });
  }

  var raf = false;
  function onScroll() {
    if (raf) return;
    raf = true;
    requestAnimationFrame(function () {
      var doc = document.documentElement;
      var top = window.scrollY || doc.scrollTop;
      var height = doc.scrollHeight - doc.clientHeight;
      var pct = height > 0 ? (top / height) * 100 : 0;
      bar.style.width = pct.toFixed(2) + '%';

      if (header) {
        header.classList.toggle('scrolled', top > 8);
      }

      // 找到当前视口顶部的第一个 section
      var current = null;
      var threshold = window.innerHeight * 0.35;
      for (var i = 0; i < sections.length; i++) {
        var rect = sections[i].el.getBoundingClientRect();
        if (rect.top <= threshold) {
          current = sections[i].el.id;
        } else {
          break;
        }
      }
      setActiveLink(current || '');

      raf = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- 4. 按钮涟漪跟随 ----------
  document.querySelectorAll('.btn').forEach(function (btn) {
    btn.addEventListener('mousemove', function (e) {
      var rect = btn.getBoundingClientRect();
      var x = ((e.clientX - rect.left) / rect.width) * 100;
      var y = ((e.clientY - rect.top) / rect.height) * 100;
      btn.style.setProperty('--x', x + '%');
      btn.style.setProperty('--y', y + '%');
    });
  });
})();
