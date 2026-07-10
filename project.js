document.addEventListener('DOMContentLoaded', () => {
  // --- STATE ---
  let currentLang = localStorage.getItem('lang') || 'ar';
  let projectId = new URLSearchParams(window.location.search).get('id');

  // --- FALLBACK REDIRECT ---
  if (!projectId) {
    // If no project ID is provided, go to main portfolio view
    window.location.href = 'index.html#projects';
    return;
  }

  // --- DOM SELECTORS ---
  const langToggle = document.getElementById('lang-toggle');
  const navbar = document.getElementById('navbar');
  const backHomeBtn = document.getElementById('back-home-btn');

  // --- TRANSLATION & RENDER ENGINE ---
  function initLanguage() {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    langToggle.textContent = currentLang === 'ar' ? 'EN' : 'AR';
    
    if (currentLang === 'ar') {
      document.body.classList.add('rtl-body');
      backHomeBtn.textContent = 'محفظة المشاريع';
      backHomeBtn.href = 'index.html#projects';
    } else {
      document.body.classList.remove('rtl-body');
      backHomeBtn.textContent = 'Portfolio Grid';
      backHomeBtn.href = 'index.html#projects';
    }
    
    renderTranslations();
    renderProjectDetails();
  }

  function toggleLanguage() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('lang', currentLang);
    initLanguage();
  }

  function renderTranslations() {
    const langData = siteData[currentLang];
    
    // Header Logo & Nav Links
    document.getElementById('nav-logo-text').textContent = langData.nav.logo;
    document.getElementById('nav-logo-sub').textContent = langData.nav.logoSub;
    document.getElementById('footer-logo-text').textContent = langData.nav.logo;
    document.getElementById('footer-logo-sub').textContent = langData.nav.logoSub;

    // Footer Sitemap & Contact Info
    document.getElementById('footer-label-links').textContent = currentLang === 'ar' ? 'خريطة الموقع' : 'Sitemap';
    document.getElementById('footer-label-contact').textContent = currentLang === 'ar' ? 'تواصل معنا' : 'Contact Us';
    document.getElementById('footer-address').textContent = langData.contactPage.address;
    document.getElementById('footer-phone').textContent = langData.contactPage.phone;
    document.getElementById('footer-email').textContent = langData.contactPage.email;
    document.getElementById('footer-copy').textContent = `${new Date().getFullYear()} ${langData.nav.logo}. ${currentLang === 'ar' ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}`;
    document.getElementById('footer-credit').textContent = currentLang === 'ar' ? 'بُنيت بامتياز ودقة معمارية' : 'Built with architectural excellence';
  }

  function renderProjectDetails() {
    const project = siteData.projects.find(p => p.id === projectId);
    
    if (!project) {
      window.location.href = 'index.html#projects';
      return;
    }

    const details = project[currentLang];
    const trans = siteData[currentLang].projectDetail;
    const categoryLabel = siteData[currentLang].projectsPage.categories[project.category];

    // Set Page Document Title
    document.title = `${details.title} | ${siteData[currentLang].nav.logo}`;

    // Update Hero Cover Section
    document.getElementById('detail-hero-img').src = project.images[0];
    document.getElementById('detail-title').textContent = details.title;
    document.getElementById('detail-sector-banner').textContent = categoryLabel;

    // Update Back Link Text
    document.getElementById('detail-back-btn').textContent = trans.back;

    // Update Sidebar Meta Elements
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

    // Update Story Blocks (Brief, Challenge, Solution, Details)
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

    // Render Editorial Edge-to-Edge Gallery
    const galleryContainer = document.getElementById('detail-gallery');
    galleryContainer.innerHTML = '';
    
    if (project.images.length > 1) {
      galleryContainer.innerHTML += `
        <div class="gallery-fullbleed">
          <img src="${project.images[1]}" alt="Gallery Large" loading="lazy">
        </div>
      `;
    }
    
    if (project.images.length > 2) {
      galleryContainer.innerHTML += `
        <div class="gallery-grid-split">
          <img src="${project.images[2]}" alt="Gallery Split Left" loading="lazy">
          <img src="${project.images[0]}" alt="Gallery Split Right" loading="lazy">
        </div>
      `;
    }

    // Related Projects recommendations
    document.getElementById('detail-related-title').textContent = trans.related;
    const relatedContainer = document.getElementById('detail-related-container');
    relatedContainer.innerHTML = '';

    // Recommend up to 4 similar projects, excluding the active one
    let related = siteData.projects.filter(p => p.category === project.category && p.id !== project.id);
    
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

  // --- SCROLL ANIMATIONS ---
  window.addEventListener('scroll', () => {
    // Header background coloring
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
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

  // Bind Switch
  langToggle.addEventListener('click', toggleLanguage);

  // Initialize
  initLanguage();
});
