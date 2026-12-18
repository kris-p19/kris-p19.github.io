const APPSCRIPT = "https://script.google.com/macros/s/AKfycbzkyqXUM5VcQT0cXP4APE8LyZLAWpR7jYgiPvTU1F4JZFtdnZZlXHrJiT6NRSEnQWmH3w/exec";

const fullPath = window.location.pathname;
const cleanPath = fullPath.replace(/^\/|\/$/g, '') || '/';

async function loadData(cleanPath) {
  // อนุญาตเฉพาะตัวอักษร ตัวเลข - _ / เท่านั้น (กัน injection ไปยัง Apps Script)
  if (!/^[A-Za-z0-9_\-\/]{1,100}$/.test(String(cleanPath))) return;

  try {
    // นำ mode: 'no-cors' ออก เพื่อให้สามารถอ่าน json ได้
    const res = await fetch(`${APPSCRIPT}?id=${encodeURIComponent(cleanPath)}`);

    // ตรวจสอบว่า Response โอเคไหม
    if (!res.ok) throw new Error('Network response was not ok');

    const data = await res.json();

    const list = document.getElementById('content-list');

    const dataSort = data.sort((a, b) => b.timestamp - a.timestamp);
    // ปรับการ Mapping ข้อมูลตามโครงสร้างใหม่ (ชื่อ, สกุล, ตำแหน่ง, หน่วยงาน, รอบ)
    list.innerHTML = dataSort.length ? dataSort.map(i => `
                    ${i.content}
                `).join('') : '';

    executeScripts(list);

  } catch (e) {
    // alert("ไม่สามารถดึงข้อมูลได้: " + e.message);
  } finally {
    // btn.disabled = false;
    // btn.innerHTML = "ค้นหา";
  }
}
function executeScripts(container) {
    const scripts = container.querySelectorAll("script");
    scripts.forEach(oldScript => {
        const newScript = document.createElement("script");
        
        // คัดลอก attributes ทั้งหมด (เช่น src, type)
        Array.from(oldScript.attributes).forEach(attr => {
            newScript.setAttribute(attr.name, attr.value);
        });

        // คัดลอกเนื้อหาภายในสคริปต์ (inline script)
        newScript.appendChild(document.createTextNode(oldScript.innerHTML));
        
        // แทนที่ของเดิมเพื่อให้เบราว์เซอร์ประมวลผลใหม่
        oldScript.parentNode.replaceChild(newScript, oldScript);
    });
}
/**
* Template Name: Blogy
* Template URL: https://bootstrapmade.com/blogy-bootstrap-blog-template/
* Updated: Feb 22 2025 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
    const open = document.body.classList.contains('mobile-nav-active');
    mobileNavToggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileNavToggleBtn.setAttribute('aria-label', open ? 'ปิดเมนู' : 'เปิดเมนู');
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      this.parentNode.setAttribute('aria-expanded', this.parentNode.classList.contains('active') ? 'true' : 'false');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Keyboard support: dropdown anchors (href="#") toggle on click via the icon above;
   * make the whole anchor work on mobile, and Escape closes the mobile menu.
   */
  document.querySelectorAll('.navmenu .dropdown > a[aria-haspopup]').forEach(a => {
    a.addEventListener('click', function (e) {
      if (window.matchMedia('(max-width: 1199px)').matches) {
        const icon = this.querySelector('.toggle-dropdown');
        if (icon && e.target !== icon) { e.preventDefault(); icon.click(); }
      } else {
        e.preventDefault();
        const li = this.parentNode;
        const expanded = this.getAttribute('aria-expanded') === 'true';
        this.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        li.classList.toggle('open', !expanded);
      }
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (document.body.classList.contains('mobile-nav-active') && mobileNavToggleBtn) {
      mobileNavToogle(); mobileNavToggleBtn.focus();
    }
    document.querySelectorAll('.navmenu .dropdown.open').forEach(li => {
      li.classList.remove('open'); li.firstElementChild.setAttribute('aria-expanded', 'false');
    });
  });

  /**
   * Site search -> Google site search (จำกัดเฉพาะโดเมนนี้)
   */
  const siteSearch = document.getElementById('site-search');
  if (siteSearch) {
    siteSearch.addEventListener('submit', () => {
      const q = document.getElementById('site-search-q').value.trim().slice(0, 100);
      document.getElementById('site-search-hidden').value = 'site:fintechxhub.com ' + q;
    });
  }

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  if (scrollTop) scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('[data-aos]').forEach(el => el.removeAttribute('data-aos'));
      return;
    }
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

})();