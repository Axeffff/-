document.addEventListener('DOMContentLoaded', () => {
  // --- STATE ---
  let currentLang = localStorage.getItem('lang') || 'ar';
  let heroTimer = null;
  let currentHeroIndex = 0;
  const HERO_INTERVAL = 6000; // 6 seconds

  // --- DOM SELECTORS ---
  const langToggle = document.getElementById('lang-toggle');
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menu-toggle');
  const menuOverlay = document.getElementById('menu-overlay');
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  // --- TRANSLATION ENGINE ---
  function initLanguage() {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    langToggle.textContent = currentLang === 'ar' ? 'EN' : 'AR';
    
    if (currentLang === 'ar') {
      document.body.classList.add('rtl-body');
    } else {
      document.body.classList.remove('rtl-body');
    }
    
    renderStaticTranslations();
    renderDynamicContent();
  }

  function toggleLanguage() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('lang', currentLang);
    initLanguage();
    
    // If we are currently in project detail view, re-render it
    const hash = window.location.hash;
    if (hash.startsWith('#project?id=')) {
      renderProjectDetail(hash.split('=')[1]);
    }
  }

  function renderStaticTranslations() {
    const langData = siteData[currentLang];
    
    // Nav Bar
    document.getElementById('nav-logo-text').textContent = langData.nav.logo;
    document.getElementById('nav-logo-sub').textContent = langData.nav.logoSub;
    document.getElementById('footer-logo-text').textContent = langData.nav.logo;
    document.getElementById('footer-logo-sub').textContent = langData.nav.logoSub;

    // Nav Links (both main and overlay)
    const links = document.querySelectorAll('[data-nav]');
    links.forEach(link => {
      const navKey = link.getAttribute('data-nav');
      if (langData.nav[navKey]) {
        link.textContent = langData.nav[navKey];
      }
    });

    // Menu Overlay Footer
    document.getElementById('overlay-footer-address').textContent = langData.contactPage.address;
    document.getElementById('overlay-footer-phone').textContent = langData.contactPage.phone;
    document.getElementById('overlay-footer-copy').textContent = `${new Date().getFullYear()} ${langData.nav.logo}. ${currentLang === 'ar' ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}`;

    // Footer Info
    document.getElementById('footer-label-links').textContent = currentLang === 'ar' ? 'خريطة الموقع' : 'Sitemap';
    document.getElementById('footer-label-contact').textContent = currentLang === 'ar' ? 'تواصل معنا' : 'Contact Us';
    document.getElementById('footer-address').textContent = langData.contactPage.address;
    document.getElementById('footer-phone').textContent = langData.contactPage.phone;
    document.getElementById('footer-email').textContent = langData.contactPage.email;
    document.getElementById('footer-copy').textContent = `${new Date().getFullYear()} ${langData.nav.logo}. ${currentLang === 'ar' ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}`;
    document.getElementById('footer-credit').textContent = currentLang === 'ar' ? 'بُنيت بامتياز ودقة معمارية' : 'Built with architectural excellence';

    // Section Labels
    document.getElementById('label-why').textContent = langData.whyAldar.title;
    document.getElementById('label-featured').textContent = currentLang === 'ar' ? 'المشاريع المميزة' : 'Featured Projects';
    document.getElementById('label-portfolio').textContent = langData.projectsPage.title;
    document.getElementById('label-about').textContent = langData.nav.about;
    document.getElementById('label-philosophy').textContent = currentLang === 'ar' ? 'فلسفتنا' : 'Our Philosophy';
    document.getElementById('label-team').textContent = currentLang === 'ar' ? 'فريقنا' : 'Our Team';
    document.getElementById('label-methodology').textContent = langData.nav.methodology;
    document.getElementById('label-services').textContent = langData.nav.services;
    document.getElementById('label-insights').textContent = langData.nav.insights;
    document.getElementById('label-contact').textContent = langData.nav.contact;

    // View Titles / Subtitles
    document.getElementById('why-title').textContent = langData.whyAldar.title;
    document.getElementById('why-subtitle').textContent = langData.whyAldar.subtitle;
    document.getElementById('featured-title').textContent = currentLang === 'ar' ? 'مشاريع نموذجية مختارة' : 'Selected Masterpieces';
    
    document.getElementById('portfolio-title').textContent = langData.nav.projects;
    document.getElementById('portfolio-subtitle').textContent = langData.projectsPage.subtitle;
    
    document.getElementById('about-legacy-title').textContent = langData.aboutPage.legacyTitle;
    document.getElementById('about-legacy-subtitle').textContent = langData.aboutPage.legacySubtitle;
    document.getElementById('about-philosophy-title').textContent = langData.aboutPage.philosophyTitle;
    document.getElementById('about-philosophy-subtitle').textContent = langData.aboutPage.philosophySubtitle;
    document.getElementById('about-team-title').textContent = langData.aboutPage.teamTitle;
    document.getElementById('about-team-subtitle').textContent = langData.aboutPage.teamSubtitle;
    
    document.getElementById('methodology-title').textContent = langData.nav.methodology;
    document.getElementById('methodology-subtitle').textContent = langData.methodologyPage.subtitle;
    
    document.getElementById('services-title').textContent = currentLang === 'ar' ? 'الخدمات الاستشارية' : 'Engineering Services';
    document.getElementById('services-subtitle').textContent = langData.servicesPage.subtitle;
    
    document.getElementById('insights-title').textContent = langData.nav.insights;
    document.getElementById('insights-subtitle').textContent = langData.insightsPage.subtitle;
    
    document.getElementById('contact-title').textContent = currentLang === 'ar' ? 'لنصنع أثراً معاً' : 'Let\'s Create Impact';
    document.getElementById('contact-subtitle').textContent = langData.contactPage.subtitle;

    // Contact info labels
    document.getElementById('contact-info-label-office').textContent = langData.contactPage.officeTitle;
    document.getElementById('contact-info-address').textContent = langData.contactPage.address;
    document.getElementById('contact-info-label-phone').textContent = currentLang === 'ar' ? 'الهاتف' : 'Phone';
    document.getElementById('contact-info-phone').textContent = langData.contactPage.phone;
    document.getElementById('contact-info-label-email').textContent = currentLang === 'ar' ? 'البريد الإلكتروني' : 'Email';
    document.getElementById('contact-info-email').textContent = langData.contactPage.email;
    document.getElementById('contact-info-label-hours').textContent = currentLang === 'ar' ? 'أوقات العمل' : 'Business Hours';
    document.getElementById('contact-info-hours').textContent = langData.contactPage.hours;

    // Contact Form Inputs
    document.getElementById('contact-form-header').textContent = langData.contactPage.formTitle;
    document.getElementById('form-name').placeholder = langData.contactPage.namePlaceholder;
    document.getElementById('form-email').placeholder = langData.contactPage.emailPlaceholder;
    document.getElementById('form-phone').placeholder = langData.contactPage.phonePlaceholder;
    document.getElementById('form-company').placeholder = langData.contactPage.companyPlaceholder;
    document.getElementById('form-message').placeholder = langData.contactPage.messagePlaceholder;
    document.getElementById('form-submit-btn').textContent = langData.contactPage.submit;
  }

  function renderDynamicContent() {
    const langData = siteData[currentLang];

    // 1. Hero Content Static details updates (Button & Slides database)
    document.getElementById('home-hero-title').textContent = langData.hero.title;
    document.getElementById('home-hero-sub').textContent = langData.hero.subtitle;
    document.getElementById('home-hero-cta').textContent = langData.hero.cta;

    // 2. Why Aldar Cards
    const whyContainer = document.getElementById('why-cards-container');
    whyContainer.innerHTML = '';
    langData.whyAldar.cards.forEach(card => {
      whyContainer.innerHTML += `
        <div class="why-card reveal-on-scroll">
          <div class="why-icon">${card.icon}</div>
          <h3 class="why-card-title">${card.title}</h3>
          <p class="why-card-desc">${card.description}</p>
        </div>
      `;
    });

    // 3. Featured Projects (Home Page - 6 cards)
    const featuredContainer = document.getElementById('featured-projects-container');
    featuredContainer.innerHTML = '';
    siteData.projects.slice(0, 6).forEach(project => {
      const details = project[currentLang];
      const categoryLabel = siteData[currentLang].projectsPage.categories[project.category];
      featuredContainer.innerHTML += `
        <div class="project-card reveal-on-scroll" onclick="window.location.href = 'project.html?id=${project.id}'">
          <div class="project-img-wrapper">
            <img src="${project.images[0]}" alt="${details.title}" loading="lazy">
          </div>
          <div class="project-info">
            <div class="project-info-meta">${categoryLabel} | ${details.location}</div>
            <h3 class="project-info-title">${details.title}</h3>
            <div class="project-info-line"></div>
          </div>
        </div>
      `;
    });

    // 4. About Legacy Timeline (Vertical scroll)
    const timelineContainer = document.getElementById('legacy-timeline-container');
    timelineContainer.innerHTML = '';
    siteData.timeline.forEach((node, idx) => {
      const details = node[currentLang];
      timelineContainer.innerHTML += `
        <div class="timeline-node" data-index="${idx}">
          <div class="timeline-dot"></div>
          <div class="timeline-year">${node.year}</div>
          <div class="timeline-body">
            <div class="timeline-text">
              <p class="timeline-story">${details.story}</p>
              <div class="timeline-landmark">${details.project}</div>
            </div>
            <div class="timeline-image-wrapper">
              <img src="${node.image}" alt="Year ${node.year}" loading="lazy">
            </div>
          </div>
        </div>
      `;
    });

    // 5. Design Philosophy Items
    const philosophyContainer = document.getElementById('about-philosophy-container');
    philosophyContainer.innerHTML = '';
    langData.aboutPage.philosophyItems.forEach((item, idx) => {
      philosophyContainer.innerHTML += `
        <div class="philosophy-card reveal-on-scroll">
          <div class="philosophy-num">0${idx + 1}</div>
          <h3 class="philosophy-title">${item.title}</h3>
          <p class="philosophy-desc">${item.desc}</p>
        </div>
      `;
    });

    // 6. Leadership Team Cards
    const teamContainer = document.getElementById('about-team-container');
    teamContainer.innerHTML = '';
    langData.aboutPage.team.forEach(member => {
      teamContainer.innerHTML += `
        <div class="team-card reveal-on-scroll">
          <div class="team-img-wrapper">
            <img src="${member.image}" alt="${member.name}" loading="lazy">
          </div>
          <h3 class="team-name">${member.name}</h3>
          <span class="team-role">${member.role}</span>
        </div>
      `;
    });

    // 7. Services Page List Rows
    const servicesContainer = document.getElementById('services-rows-container');
    servicesContainer.innerHTML = '';
    langData.servicesPage.items.forEach(service => {
      servicesContainer.innerHTML += `
        <div class="service-row reveal-on-scroll">
          <div class="service-num">${service.num}</div>
          <h2 class="service-title">${service.title}</h2>
          <p class="service-desc">${service.desc}</p>
        </div>
      `;
    });

    // 8. Methodology steps (Horizontal timeline)
    const methodologyContainer = document.getElementById('methodology-steps-container');
    methodologyContainer.innerHTML = '';
    langData.methodologyPage.steps.forEach((step, idx) => {
      methodologyContainer.innerHTML += `
        <div class="methodology-step ${idx === 0 ? 'active' : ''}">
          <div class="methodology-step-header">
            <span class="methodology-step-dot"></span>
            <span class="methodology-step-num">${step.num}</span>
          </div>
          <h3 class="methodology-step-title">${step.title}</h3>
          <p class="methodology-step-desc">${step.desc}</p>
        </div>
      `;
    });

    // 9. Insights magazine cards
    const insightsContainer = document.getElementById('insights-cards-container');
    insightsContainer.innerHTML = '';
    langData.insightsPage.items.forEach(article => {
      insightsContainer.innerHTML += `
        <div class="insight-card reveal-on-scroll">
          <div class="insight-img-wrapper">
            <img src="${article.image}" alt="${article.title}" loading="lazy">
          </div>
          <div class="insight-meta">
            <span>${article.category}</span>
            <span>${article.date}</span>
          </div>
          <h3 class="insight-title">${article.title}</h3>
          <p class="insight-desc">${article.desc}</p>
          <a href="#insights" class="btn-text">${langData.insightsPage.readMore}</a>
        </div>
      `;
    });

    // 10. Filter buttons (Projects Page)
    renderFilterBar();
    renderProjectsPortfolio('all');
    
    // Trigger scroll-reveal check on loaded elements
    triggerScrollReveals();
  }

  // --- HERO CAROUSEL ---
  function initHeroCarousel() {
    const heroSlider = document.getElementById('hero-slider');
    const indicatorContainer = document.getElementById('hero-indicators');
    const slidesData = siteData[currentLang].hero.slides;

    // Clear and build slides
    // Keep overlay content, but inject slides
    const existingSlides = heroSlider.querySelectorAll('.hero-slide');
    existingSlides.forEach(s => s.remove());

    indicatorContainer.innerHTML = '';

    slidesData.forEach((slide, idx) => {
      // Create slide HTML
      const slideDiv = document.createElement('div');
      slideDiv.className = `hero-slide ${idx === 0 ? 'active' : ''}`;
      slideDiv.innerHTML = `<img src="${slide.image}" alt="${slide.title}">`;
      heroSlider.insertBefore(slideDiv, heroSlider.firstChild);

      // Create indicators
      indicatorContainer.innerHTML += `
        <div class="hero-ind-line ${idx === 0 ? 'active' : ''}" data-slide="${idx}"></div>
      `;
    });

    currentHeroIndex = 0;
    startHeroRotation();
  }

  function startHeroRotation() {
    if (heroTimer) clearInterval(heroTimer);
    
    // Reset indicator animation
    resetIndicators();
    animateActiveIndicator();

    heroTimer = setInterval(() => {
      navigateHero(1);
    }, HERO_INTERVAL);
  }

  function navigateHero(direction) {
    const slides = document.querySelectorAll('.hero-slide');
    const indicators = document.querySelectorAll('.hero-ind-line');
    if (slides.length === 0) return;

    slides[currentHeroIndex].classList.remove('active');
    indicators[currentHeroIndex].classList.remove('active');

    currentHeroIndex = (currentHeroIndex + direction + slides.length) % slides.length;

    slides[currentHeroIndex].classList.add('active');
    indicators[currentHeroIndex].classList.add('active');

    // Sync indicators class for triggers
    document.querySelector('.hero-slider').className = 'hero-slider hero-slide-active';
    
    startHeroRotation();
  }

  function resetIndicators() {
    const indicators = document.querySelectorAll('.hero-ind-line');
    indicators.forEach(ind => {
      ind.classList.remove('active');
    });
  }

  function animateActiveIndicator() {
    const indicators = document.querySelectorAll('.hero-ind-line');
    if (indicators[currentHeroIndex]) {
      // Small timeout to allow css style reset to propagate
      setTimeout(() => {
        indicators[currentHeroIndex].classList.add('active');
      }, 50);
    }
  }

  document.getElementById('hero-prev').addEventListener('click', () => navigateHero(-1));
  document.getElementById('hero-next').addEventListener('click', () => navigateHero(1));

  // --- PROJECT FILTERING ---
  function renderFilterBar() {
    const bar = document.getElementById('project-filter-bar');
    bar.innerHTML = '';
    const categories = siteData[currentLang].projectsPage.categories;
    
    Object.keys(categories).forEach(key => {
      bar.innerHTML += `
        <button class="filter-btn ${key === 'all' ? 'active' : ''}" data-filter="${key}">
          ${categories[key]}
        </button>
      `;
    });

    // Add click listeners
    const buttons = bar.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filterVal = btn.getAttribute('data-filter');
        renderProjectsPortfolio(filterVal);
      });
    });
  }

  function renderProjectsPortfolio(filterCategory) {
    const container = document.getElementById('projects-portfolio-container');
    container.innerHTML = '';

    const filtered = filterCategory === 'all' 
      ? siteData.projects 
      : siteData.projects.filter(p => p.category === filterCategory);

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="grid-column: span 12; padding: 4rem 0; text-align: center; color: #888888;">
          ${currentLang === 'ar' ? 'لا توجد مشاريع في هذا القسم بعد.' : 'No projects available in this category yet.'}
        </div>
      `;
      return;
    }

    filtered.forEach(project => {
      const details = project[currentLang];
      const categoryLabel = siteData[currentLang].projectsPage.categories[project.category];
      container.innerHTML += `
        <div class="project-card reveal-on-scroll" onclick="window.location.href = 'project.html?id=${project.id}'" style="opacity: 1; transform: translateY(0);">
          <div class="project-img-wrapper">
            <img src="${project.images[0]}" alt="${details.title}" loading="lazy">
          </div>
          <div class="project-info">
            <div class="project-info-meta">${categoryLabel} | ${details.location}</div>
            <h3 class="project-info-title">${details.title}</h3>
            <div class="project-info-line"></div>
          </div>
        </div>
      `;
    });

    triggerScrollReveals();
  }

  // --- PROJECT DETAIL RENDERING ---
  function renderProjectDetail(projectId) {
    const project = siteData.projects.find(p => p.id === projectId);
    if (!project) {
      window.location.hash = '#projects';
      return;
    }

    const details = project[currentLang];
    const trans = siteData[currentLang].projectDetail;
    const categoryLabel = siteData[currentLang].projectsPage.categories[project.category];

    // Update Cover
    document.getElementById('detail-hero-img').src = project.images[0];
    document.getElementById('detail-title').textContent = details.title;
    document.getElementById('detail-sector-banner').textContent = categoryLabel;

    // Update Back button text
    document.getElementById('detail-back-btn').textContent = trans.back;

    // Update Meta sidebar
    const metaContainer = document.getElementById('detail-meta');
    metaContainer.innerHTML = `
      <div class="project-meta-item">
        <span class="project-meta-label">${trans.location}</span>
        <span class="project-meta-value">${details.location}</span>
      </div>
      <div class="project-meta-item">
        <span class="project-meta-label">${trans.year}</span>
        <span class="project-meta-value">${details.year}</span>
      </div>
      <div class="project-meta-item">
        <span class="project-meta-label">${trans.client}</span>
        <span class="project-meta-value">${details.client}</span>
      </div>
      <div class="project-meta-item">
        <span class="project-meta-label">${trans.sector}</span>
        <span class="project-meta-value">${details.sector}</span>
      </div>
    `;

    // Update Brief and stories
    const storyContainer = document.getElementById('detail-story');
    storyContainer.innerHTML = `
      <div class="project-story-block reveal-on-scroll">
        <h3>${trans.brief}</h3>
        <p>${details.brief}</p>
      </div>
      <div class="project-story-block reveal-on-scroll">
        <h3>${trans.challenge}</h3>
        <p>${details.challenge}</p>
      </div>
      <div class="project-story-block reveal-on-scroll">
        <h3>${trans.solution}</h3>
        <p>${details.solution}</p>
      </div>
      <div class="project-story-block reveal-on-scroll">
        <h3>${trans.details}</h3>
        <p>${details.details}</p>
      </div>
    `;

    // Build Gallery (Edge to Edge, Editorial Layout)
    const galleryContainer = document.getElementById('detail-gallery');
    galleryContainer.innerHTML = '';
    
    if (project.images.length > 1) {
      // First extra image: Full bleed
      galleryContainer.innerHTML += `
        <div class="gallery-fullbleed">
          <img src="${project.images[1]}" alt="Gallery Large" loading="lazy">
        </div>
      `;
    }
    
    if (project.images.length > 2) {
      // Second and third extra images (or reuse): Split screen
      galleryContainer.innerHTML += `
        <div class="gallery-grid-split">
          <img src="${project.images[2]}" alt="Gallery Split Left" loading="lazy">
          <img src="${project.images[0]}" alt="Gallery Split Right" loading="lazy">
        </div>
      `;
    }

    // Related projects (Recommend 4 similar projects)
    document.getElementById('detail-related-title').textContent = trans.related;
    const relatedContainer = document.getElementById('detail-related-container');
    relatedContainer.innerHTML = '';

    // Filter projects in same category (exclude current)
    let related = siteData.projects.filter(p => p.category === project.category && p.id !== project.id);
    
    // If not enough, fill with other projects
    if (related.length < 4) {
      const extra = siteData.projects.filter(p => p.id !== project.id && !related.includes(p));
      related = [...related, ...extra].slice(0, 4);
    } else {
      related = related.slice(0, 4);
    }

    related.forEach(relProj => {
      const relDetails = relProj[currentLang];
      const relCatLabel = siteData[currentLang].projectsPage.categories[relProj.category];
      relatedContainer.innerHTML += `
        <div class="related-card project-card reveal-on-scroll" onclick="window.location.href = 'project.html?id=${relProj.id}'">
          <div class="project-img-wrapper" style="aspect-ratio: 4/3;">
            <img src="${relProj.images[0]}" alt="${relDetails.title}" loading="lazy">
          </div>
          <div class="project-info">
            <div class="project-info-meta">${relCatLabel} | ${relDetails.location}</div>
            <h4 class="project-info-title" style="font-size: 1.15rem; min-height: 2.8rem;">${relDetails.title}</h4>
            <div class="project-info-line"></div>
          </div>
        </div>
      `;
    });

    triggerScrollReveals();
  }

  // --- ROUTER VIEW SWITCHING ---
  function router() {
    const hash = window.location.hash || '#home';
    const mainContent = document.getElementById('main-content');
    
    // Close mobile overlay if open
    menuOverlay.classList.remove('open');
    menuToggle.classList.remove('active');
    document.body.style.overflow = '';

    // Scroll to top instantly before showing new content
    window.scrollTo(0, 0);

    // Hide all views
    const views = document.querySelectorAll('.router-view');
    views.forEach(v => {
      v.classList.remove('active-view');
    });

    // Check sub-routing
    if (hash.startsWith('#project?id=')) {
      const projectId = hash.split('=')[1];
      renderProjectDetail(projectId);
      const detailView = document.getElementById('project-detail-view');
      detailView.classList.add('active-view');
      updateNavHighlight('#projects');
    } else {
      // Normal route
      const viewId = hash.substring(1) + '-view';
      const activeView = document.getElementById(viewId);
      if (activeView) {
        activeView.classList.add('active-view');
        updateNavHighlight(hash);
        
        // Start or stop carousel based on view
        if (hash === '#home') {
          initHeroCarousel();
        } else {
          if (heroTimer) clearInterval(heroTimer);
        }
      } else {
        // Fallback
        window.location.hash = '#home';
      }
    }

    // Trigger transitions and scroll reveal updates
    updateNavbarScrollState();
    triggerScrollReveals();
  }

  function updateNavHighlight(hash) {
    const links = document.querySelectorAll('.nav-links a, .menu-overlay-links a');
    links.forEach(l => {
      const linkHash = l.getAttribute('href');
      if (linkHash === hash) {
        l.classList.add('active');
      } else {
        l.classList.remove('active');
      }
    });
  }

  window.addEventListener('hashchange', router);

  // --- SCROLL ANIMATIONS & INTERACTIVE STATES ---
  function updateNavbarScrollState() {
    const hash = window.location.hash || '#home';
    if (hash === '#home') {
      if (window.scrollY > 80) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    } else {
      // Subpages always show white background navbar with dark text
      navbar.classList.add('scrolled');
    }
  }

  window.addEventListener('scroll', () => {
    // 1. Header scroll state
    updateNavbarScrollState();

    // 2. Legacy Vertical Timeline Progress & Activations
    const timelineNodes = document.querySelectorAll('.timeline-node');
    const timelineProgress = document.getElementById('timeline-progress');
    
    if (timelineNodes.length > 0) {
      const timelineBox = document.querySelector('.timeline-container');
      const boxRect = timelineBox.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.65;

      let lastActiveIndex = -1;

      timelineNodes.forEach((node, index) => {
        const rect = node.getBoundingClientRect();
        if (rect.top < triggerY) {
          node.classList.add('active');
          lastActiveIndex = index;
        } else {
          node.classList.remove('active');
        }
      });

      // Update progress line height
      if (lastActiveIndex >= 0) {
        const lastNodeRect = timelineNodes[lastActiveIndex].getBoundingClientRect();
        const startY = boxRect.top + window.scrollY + 15; // Dot offset
        const currentY = lastNodeRect.top + window.scrollY + 15;
        const totalHeight = boxRect.height - 120; // Reduce spacer offset
        const percentage = Math.min(100, Math.max(0, ((currentY - startY) / totalHeight) * 100));
        timelineProgress.style.height = `${percentage}%`;
      } else {
        timelineProgress.style.height = '0%';
      }
    }

    // 3. Methodology horizontal timeline steps active mapping
    const methodologyScroll = document.getElementById('methodology-scroll-container');
    if (methodologyScroll && window.location.hash === '#methodology') {
      const steps = document.querySelectorAll('.methodology-step');
      const containerRect = methodologyScroll.getBoundingClientRect();
      
      // Calculate based on scroll index or scroll position
      steps.forEach((step, idx) => {
        const rect = step.getBoundingClientRect();
        // If center of step is visible or crossed
        if (rect.left < window.innerWidth / 2 + 100) {
          steps.forEach((s, sIdx) => {
            if (sIdx === idx) s.classList.add('active');
            else s.classList.remove('active');
          });
        }
      });
    }

    // 4. Reveal on scroll
    triggerScrollReveals();
  });

  function triggerScrollReveals() {
    const reveals = document.querySelectorAll('.reveal-on-scroll');
    const triggerBottom = window.innerHeight * 0.88;

    reveals.forEach(element => {
      const rect = element.getBoundingClientRect();
      if (rect.top < triggerBottom) {
        element.classList.add('revealed');
      }
    });
  }

  // --- HAMBURGER MENU OVERLAY TOGGLE ---
  menuToggle.addEventListener('click', () => {
    const isOpen = menuOverlay.classList.contains('open');
    if (isOpen) {
      menuOverlay.classList.remove('open');
      menuToggle.classList.remove('active');
      document.body.style.overflow = '';
    } else {
      menuOverlay.classList.add('open');
      menuToggle.classList.add('active');
      document.body.style.overflow = 'hidden'; // Stop background scrolling
    }
  });

  // Language Swapper binding
  langToggle.addEventListener('click', toggleLanguage);

  // --- CONTACT FORM SUBMISSION VALIDATION ---
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Clear previous errors
    const errorElements = document.querySelectorAll('.form-error');
    errorElements.forEach(err => err.style.display = 'none');
    
    const inputs = contactForm.querySelectorAll('.form-input');
    inputs.forEach(input => input.style.borderBottomColor = '');

    let isValid = true;

    // Name Validation
    const nameInput = document.getElementById('form-name');
    if (!nameInput.value.trim()) {
      showError('name', currentLang === 'ar' ? 'هذا الحقل مطلوب' : 'This field is required');
      nameInput.style.borderBottomColor = '#D32F2F';
      isValid = false;
    }

    // Email Validation
    const emailInput = document.getElementById('form-email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim()) {
      showError('email', currentLang === 'ar' ? 'هذا الحقل مطلوب' : 'This field is required');
      emailInput.style.borderBottomColor = '#D32F2F';
      isValid = false;
    } else if (!emailRegex.test(emailInput.value.trim())) {
      showError('email', currentLang === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح' : 'Please enter a valid email address');
      emailInput.style.borderBottomColor = '#D32F2F';
      isValid = false;
    }

    // Message Validation
    const messageInput = document.getElementById('form-message');
    if (!messageInput.value.trim()) {
      showError('message', currentLang === 'ar' ? 'هذا الحقل مطلوب' : 'This field is required');
      messageInput.style.borderBottomColor = '#D32F2F';
      isValid = false;
    }

    if (isValid) {
      sendForm();
    }
  });

  function showError(fieldId, message) {
    const err = document.getElementById(`error-${fieldId}`);
    if (err) {
      err.textContent = message;
      err.style.display = 'block';
    }
  }

  function sendForm() {
    const submitBtn = document.getElementById('form-submit-btn');
    const originalText = submitBtn.textContent;
    const langData = siteData[currentLang];

    // Disable button & show spinner state
    submitBtn.disabled = true;
    submitBtn.textContent = langData.contactPage.sending;
    submitBtn.style.opacity = '0.7';

    // Simulate network latency (1.5 seconds)
    setTimeout(() => {
      // Clear form
      contactForm.reset();
      
      // Enable button
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
      submitBtn.style.opacity = '';

      // Show success popup
      formSuccess.textContent = langData.contactPage.success;
      formSuccess.style.display = 'block';
      
      // Scroll success message into view
      formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });

      // Fade out success message after 5 seconds
      setTimeout(() => {
        formSuccess.style.display = 'none';
      }, 5000);

    }, 1500);
  }

  // --- INITIALIZATION ---
  initLanguage();
  router(); // Parse initial hash and load view
  
  // Custom global smooth scroll trigger logic for anchors
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetHash = this.getAttribute('href');
      // If it is a normal hash on this page (not detailed project navigation done via JS)
      if (targetHash.indexOf('?') === -1) {
        e.preventDefault();
        window.location.hash = targetHash;
      }
    });
  });
});
