/**
 * 个人技术博客 - 交互脚本
 */

(function () {
  'use strict';

  // ==========================================
  // 1. 暗色模式切换
  // ==========================================
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('theme');

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    if (themeToggle) {
      themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
  }

  // 跟随系统偏好
  if (!savedTheme) {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(prefersDark ? 'dark' : 'light');
  } else {
    setTheme(savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const current = document.documentElement.getAttribute('data-theme');
      setTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  // ==========================================
  // 2. 导航高亮
  // ==========================================
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-links a');

  navLinks.forEach(function (link) {
    const href = link.getAttribute('href');
    if (href && currentPath.endsWith(href)) {
      link.classList.add('active');
    }
    // 首页特殊处理
    if ((currentPath === '/' || currentPath.endsWith('/index.html') || currentPath === '') && href === 'index.html') {
      link.classList.add('active');
    }
  });

  // ==========================================
  // 3. 移动端导航菜单
  // ==========================================
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const navLinksContainer = document.querySelector('.nav-links');

  if (menuBtn && navLinksContainer) {
    menuBtn.addEventListener('click', function () {
      navLinksContainer.classList.toggle('open');
    });

    // 点击导航链接后关闭菜单
    navLinksContainer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinksContainer.classList.remove('open');
      });
    });
  }

  // ==========================================
  // 4. 回到顶部按钮
  // ==========================================
  const backToTop = document.querySelector('.back-to-top');

  if (backToTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 300) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ==========================================
  // 5. 文章搜索过滤（博客页）
  // ==========================================
  const searchInput = document.getElementById('searchInput');
  const blogPosts = document.querySelectorAll('.blog-post');

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      const query = this.value.toLowerCase().trim();

      blogPosts.forEach(function (post) {
        const title = post.querySelector('h3')?.textContent?.toLowerCase() || '';
        const desc = post.querySelector('p')?.textContent?.toLowerCase() || '';
        const tags = post.querySelector('.post-tags')?.textContent?.toLowerCase() || '';

        if (title.includes(query) || desc.includes(query) || tags.includes(query)) {
          post.style.display = '';
        } else {
          post.style.display = 'none';
        }
      });
    });
  }

  // ==========================================
  // 6. 页面滚动渐入动画
  // ==========================================
  const animateElements = document.querySelectorAll('.card, .blog-post, .kb-category, .experience-item');

  if (animateElements.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    animateElements.forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      observer.observe(el);
    });
  }

})();
