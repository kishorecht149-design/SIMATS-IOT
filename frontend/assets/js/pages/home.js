/**
 * Home Page Controller
 * Handles all dynamic content loading for the SIMATS IoT Portal home page
 * @module pages/home
 */

(function () {
  'use strict';

  /* =========================================================
   * CONFIGURATION
   * ========================================================= */
  const API_BASE = window.API_BASE || 'http://localhost:5000/api/v1';

  /* =========================================================
   * PAGE INITIALIZATION
   * ========================================================= */
  document.addEventListener('DOMContentLoaded', async function () {
    // Initialize core utilities
    if (typeof initAOS === 'function') initAOS();
    if (typeof initDarkMode === 'function') initDarkMode();
    if (typeof initNavbar === 'function') initNavbar();
    if (typeof initAuthNav === 'function') initAuthNav();

    // Initialize particle background
    initParticles();

    // Initialize GSAP animations
    initHeroAnimations();

    // Load all dynamic content concurrently
    await Promise.allSettled([
      loadWebsiteSettings(),
      loadFeaturedEvent(),
      loadStatistics(),
      loadAnnouncements(),
      loadUpcomingEvents(),
      loadAboutPreview(),
      loadGalleryPreview(),
      loadSponsors(),
      loadTestimonials(),
      loadMessages(),
    ]);

    // Initialize Swiper instances after content loads
    setTimeout(() => {
      initGallerySwiper();
      initTestimonialsSwiper();
      initAnnouncementMarquee();
    }, 500);
  });

  /* =========================================================
   * HERO ANIMATIONS (GSAP)
   * ========================================================= */
  function initHeroAnimations() {
    if (typeof gsap === 'undefined') return;

    // Register ScrollTrigger
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    // Staggered entrance animation
    gsap.from('.hero-badge', {
      y: -30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      delay: 0.3,
    });

    gsap.from('.hero-college', {
      y: 20,
      opacity: 0,
      duration: 0.7,
      ease: 'power3.out',
      delay: 0.5,
    });

    gsap.from('.hero-heading', {
      y: 40,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      delay: 0.7,
    });

    gsap.from('.hero-subheading', {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      delay: 0.9,
    });

    gsap.from('.hero-ctas', {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      delay: 1.1,
    });

    gsap.from('.hero-mini-stats', {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      delay: 1.3,
    });

    gsap.from('.countdown-card', {
      x: 60,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      delay: 1,
    });

    // Floating elements animation
    document.querySelectorAll('.float-el').forEach((el, i) => {
      gsap.to(el, {
        y: -20,
        duration: 2 + i * 0.3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: i * 0.2,
      });
    });

    // Stats counter animation on scroll
    if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.create({
        trigger: '#statistics',
        start: 'top 80%',
        onEnter: () => animateStatsCounters(),
        once: true,
      });
    }
  }

  /* =========================================================
   * PARTICLE BACKGROUND
   * ========================================================= */
  function initParticles() {
    const container = document.getElementById('heroParticles');
    if (!container) return;

    const particleCount = 60;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < particleCount; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      const size = Math.random() * 4 + 2;
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const duration = Math.random() * 20 + 10;
      const delay = Math.random() * 10;
      const opacity = Math.random() * 0.4 + 0.1;

      p.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${x}%;
        top: ${y}%;
        animation-duration: ${duration}s;
        animation-delay: -${delay}s;
        opacity: ${opacity};
      `;
      fragment.appendChild(p);
    }

    container.appendChild(fragment);
  }

  /* =========================================================
   * LOAD WEBSITE SETTINGS
   * ========================================================= */
  async function loadWebsiteSettings() {
    try {
      const res = await fetch(`${API_BASE}/settings`);
      if (!res.ok) return;
      const { data } = await res.json();
      if (!data) return;

      // Update site meta
      if (data.siteName) {
        document.querySelector('.brand-name').textContent = data.siteName;
        document.getElementById('footerBrandName').textContent = data.siteName;
      }

      // Update footer contact info
      if (data.contactInfo) {
        if (data.contactInfo.address) document.getElementById('footerAddress').textContent = data.contactInfo.address;
        if (data.contactInfo.email) {
          const emailEl = document.getElementById('footerEmail');
          emailEl.textContent = data.contactInfo.email;
          emailEl.href = `mailto:${data.contactInfo.email}`;
        }
        if (data.contactInfo.phone) {
          const phoneEl = document.getElementById('footerPhone');
          phoneEl.textContent = data.contactInfo.phone;
          phoneEl.href = `tel:${data.contactInfo.phone.replace(/\s/g, '')}`;
        }
      }

      // Update social links
      if (data.socialLinks) {
        const socials = data.socialLinks;
        const socialContainer = document.getElementById('footerSocials');
        if (socialContainer && socials) {
          const links = [
            { key: 'facebook', icon: 'fa-brands fa-facebook-f', label: 'Facebook' },
            { key: 'instagram', icon: 'fa-brands fa-instagram', label: 'Instagram' },
            { key: 'linkedin', icon: 'fa-brands fa-linkedin-in', label: 'LinkedIn' },
            { key: 'youtube', icon: 'fa-brands fa-youtube', label: 'YouTube' },
            { key: 'github', icon: 'fa-brands fa-github', label: 'GitHub' },
          ];
          socialContainer.innerHTML = links
            .filter(l => socials[l.key])
            .map(l => `<a href="${socials[l.key]}" class="social-link" target="_blank" rel="noopener" aria-label="${l.label}"><i class="${l.icon}"></i></a>`)
            .join('');
        }
      }

      // Update footer copyright
      if (data.footerText) {
        document.getElementById('footerCopy').textContent = data.footerText;
      }
    } catch (err) {
      console.warn('Settings load failed:', err.message);
    }
  }

  /* =========================================================
   * LOAD FEATURED EVENT (HERO + COUNTDOWN)
   * ========================================================= */
  async function loadFeaturedEvent() {
    try {
      const res = await fetch(`${API_BASE}/events/featured`);
      if (!res.ok) throw new Error('No featured event');
      const { data } = await res.json();
      if (!data) return;

      // Update hero content
      document.getElementById('heroHeading').innerHTML = `${data.title}<br /><span class="hero-sub-highlight">${new Date(data.date).getFullYear()}</span>`;
      document.getElementById('heroSubheading').textContent = data.shortDescription || data.description?.replace(/<[^>]*>/g, '').slice(0, 200) || '';
      document.getElementById('heroBadgeText').textContent = data.isRegistrationOpen ? '🚀 Registrations Now Open' : `📅 ${data.title}`;

      // Hero stats
      if (data.maxParticipants) {
        document.getElementById('heroStatTeams').textContent = `${Math.floor(data.maxParticipants / 4)}+`;
      }

      // Countdown
      if (data.date) {
        initCountdown(new Date(data.date), 'cd-days', 'cd-hours', 'cd-mins', 'cd-secs');
        document.getElementById('countdownLabel').textContent = data.status === 'published' ? 'Event Starts In' : 'Registration Ends In';
      }

      if (data.registrationDeadline) {
        document.getElementById('regDeadlineText').textContent = formatDate(data.registrationDeadline);
      }

      // Register buttons
      if (!data.isRegistrationOpen) {
        const regBtn = document.getElementById('countdownRegBtn');
        regBtn.textContent = 'Registration Closed';
        regBtn.classList.add('disabled');
        regBtn.removeAttribute('href');

        const heroRegBtn = document.getElementById('heroRegisterBtn');
        heroRegBtn.innerHTML = '<i class="fa-solid fa-clock me-2"></i>Registration Closed';
        heroRegBtn.classList.add('disabled');
      } else {
        document.getElementById('countdownRegBtn').href = `registration.html?eventId=${data._id}`;
        document.getElementById('heroRegisterBtn').href = `registration.html?eventId=${data._id}`;
      }

      // Featured event section
      renderFeaturedEventSection(data);
    } catch (err) {
      console.warn('Featured event load failed:', err.message);
      loadFeaturedEventFallback();
    }
  }

  function renderFeaturedEventSection(event) {
    const container = document.getElementById('featuredEventContent');
    if (!container) return;

    const bannerUrl = event.banner || 'assets/images/event-placeholder.jpg';
    const prizes = event.prizes || [];
    const totalPrize = prizes.reduce((sum, p) => sum + (p.amount || 0), 0);

    container.innerHTML = `
      <div class="row g-5 align-items-center">
        <div class="col-lg-6" data-aos="fade-right">
          <div class="featured-event-image-wrap">
            <img src="${bannerUrl}" alt="${event.title}" class="featured-event-img" loading="lazy" />
            <div class="featured-event-badge">
              <i class="fa-solid fa-star me-1"></i>Featured
            </div>
          </div>
        </div>
        <div class="col-lg-6" data-aos="fade-left">
          <div class="featured-event-content">
            <div class="d-flex gap-2 flex-wrap mb-3">
              ${event.tags?.map(t => `<span class="tag-pill">${t}</span>`).join('') || '<span class="tag-pill">IoT</span><span class="tag-pill">Engineering</span>'}
            </div>
            <h3 class="featured-event-title">${event.title}</h3>
            <p class="text-muted mb-4">${event.shortDescription || event.description?.replace(/<[^>]*>/g, '').slice(0, 200) || ''}</p>
            <div class="featured-event-meta-grid">
              <div class="meta-item">
                <i class="fa-solid fa-calendar-days text-primary"></i>
                <div>
                  <div class="meta-label">Date</div>
                  <div class="meta-value">${formatDate(event.date)}</div>
                </div>
              </div>
              <div class="meta-item">
                <i class="fa-solid fa-location-dot text-accent"></i>
                <div>
                  <div class="meta-label">Venue</div>
                  <div class="meta-value">${event.venue || 'TBA'}</div>
                </div>
              </div>
              <div class="meta-item">
                <i class="fa-solid fa-users text-primary"></i>
                <div>
                  <div class="meta-label">Participation</div>
                  <div class="meta-value">${event.registrationType === 'team' ? `Team (${event.minTeamSize || 2}–${event.maxTeamSize || 4})` : 'Individual'}</div>
                </div>
              </div>
              ${totalPrize > 0 ? `
              <div class="meta-item">
                <i class="fa-solid fa-trophy text-accent"></i>
                <div>
                  <div class="meta-label">Prize Pool</div>
                  <div class="meta-value fw-700">₹${totalPrize.toLocaleString('en-IN')}+</div>
                </div>
              </div>` : ''}
            </div>
            <div class="d-flex gap-3 flex-wrap mt-4">
              <a href="event-details.html?slug=${event.slug}" class="btn-iot-outline">
                <i class="fa-solid fa-eye me-2"></i>View Details
              </a>
              ${event.isRegistrationOpen ? `<a href="registration.html?eventId=${event._id}" class="btn-iot-primary">
                <i class="fa-solid fa-user-plus me-2"></i>Register Now
              </a>` : `<span class="btn-iot-primary disabled">Registration Closed</span>`}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function loadFeaturedEventFallback() {
    // Show static fallback content
    document.getElementById('featuredEventContent').innerHTML = `
      <div class="text-center py-5">
        <i class="fa-solid fa-calendar-plus fa-3x text-primary mb-3"></i>
        <h4>Exciting events coming soon!</h4>
        <a href="events.html" class="btn-iot-primary mt-3">Explore Events</a>
      </div>
    `;
  }

  /* =========================================================
   * COUNTDOWN TIMER
   * ========================================================= */
  let countdownInterval = null;

  function initCountdown(targetDate, daysId, hoursId, minsId, secsId) {
    if (countdownInterval) clearInterval(countdownInterval);

    function update() {
      const now = new Date().getTime();
      const target = new Date(targetDate).getTime();
      const diff = target - now;

      if (diff <= 0) {
        document.getElementById(daysId).textContent = '00';
        document.getElementById(hoursId).textContent = '00';
        document.getElementById(minsId).textContent = '00';
        document.getElementById(secsId).textContent = '00';
        document.getElementById('countdownLabel').textContent = 'Event In Progress!';
        clearInterval(countdownInterval);
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((diff % (1000 * 60)) / 1000);

      document.getElementById(daysId).textContent = String(days).padStart(2, '0');
      document.getElementById(hoursId).textContent = String(hours).padStart(2, '0');
      document.getElementById(minsId).textContent = String(mins).padStart(2, '0');
      document.getElementById(secsId).textContent = String(secs).padStart(2, '0');
    }

    update();
    countdownInterval = setInterval(update, 1000);
  }

  /* =========================================================
   * LOAD STATISTICS
   * ========================================================= */
  async function loadStatistics() {
    try {
      const res = await fetch(`${API_BASE}/analytics/summary`);
      if (!res.ok) throw new Error('Stats unavailable');
      const { data } = await res.json();

      const statsData = [
        { icon: 'fa-solid fa-calendar-days', value: data.totalEvents || 0, label: 'Total Events', suffix: '+', color: 'blue' },
        { icon: 'fa-solid fa-users', value: data.totalRegistrations || 0, label: 'Registrations', suffix: '+', color: 'green' },
        { icon: 'fa-solid fa-university', value: data.totalColleges || 0, label: 'Colleges Participated', suffix: '+', color: 'orange' },
        { icon: 'fa-solid fa-certificate', value: data.totalCertificates || 0, label: 'Certificates Issued', suffix: '+', color: 'purple' },
      ];

      renderStats(statsData);
    } catch (err) {
      // Fallback static stats
      renderStats([
        { icon: 'fa-solid fa-calendar-days', value: 5, label: 'Events Conducted', suffix: '+', color: 'blue' },
        { icon: 'fa-solid fa-users', value: 500, label: 'Registrations', suffix: '+', color: 'green' },
        { icon: 'fa-solid fa-university', value: 50, label: 'Colleges Participated', suffix: '+', color: 'orange' },
        { icon: 'fa-solid fa-trophy', value: 100, label: 'Winners', suffix: '+', color: 'purple' },
      ]);
    }
  }

  function renderStats(statsData) {
    const grid = document.getElementById('statsGrid');
    if (!grid) return;

    const colorMap = {
      blue: { bg: 'rgba(37,99,235,0.1)', color: '#2563eb' },
      green: { bg: 'rgba(22,163,74,0.1)', color: '#16a34a' },
      orange: { bg: 'rgba(249,115,22,0.1)', color: '#f97316' },
      purple: { bg: 'rgba(124,58,237,0.1)', color: '#7c3aed' },
    };

    grid.innerHTML = statsData.map((stat, i) => {
      const c = colorMap[stat.color] || colorMap.blue;
      return `
        <div class="col-6 col-md-3" data-aos="fade-up" data-aos-delay="${i * 100}">
          <div class="stat-card iot-card text-center">
            <div class="stat-icon-wrap" style="background:${c.bg}; color:${c.color}">
              <i class="${stat.icon}"></i>
            </div>
            <div class="stat-num" data-target="${stat.value}" data-suffix="${stat.suffix || ''}">0</div>
            <div class="stat-label">${stat.label}</div>
          </div>
        </div>
      `;
    }).join('');

    // Trigger counter animation
    setTimeout(animateStatsCounters, 300);
  }

  function animateStatsCounters() {
    document.querySelectorAll('.stat-num[data-target]').forEach(el => {
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || '';
      const duration = 2000;
      const start = performance.now();
      const startVal = 0;

      function update(timestamp) {
        const elapsed = timestamp - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * (target - startVal) + startVal);
        el.textContent = current.toLocaleString('en-IN') + suffix;

        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = target.toLocaleString('en-IN') + suffix;
      }

      requestAnimationFrame(update);
    });
  }

  /* =========================================================
   * LOAD ANNOUNCEMENTS
   * ========================================================= */
  async function loadAnnouncements() {
    try {
      const res = await fetch(`${API_BASE}/announcements?limit=6`);
      if (!res.ok) throw new Error('Announcements unavailable');
      const { data } = await res.json();
      const announcements = Array.isArray(data) ? data : (data.announcements || []);

      // Update marquee
      const marqueeContent = document.getElementById('marqueeContent');
      if (marqueeContent && announcements.length) {
        marqueeContent.innerHTML = announcements
          .map(a => `<span class="marquee-item"><i class="fa-solid fa-circle-dot me-2 text-accent"></i>${a.title}</span>`)
          .join('');
      }

      // Update announcements grid
      const grid = document.getElementById('announcementsGrid');
      if (grid) {
        const cardAnnouncements = announcements.slice(0, 3);
        if (cardAnnouncements.length === 0) {
          grid.innerHTML = '<div class="col-12 text-center text-muted py-4"><i class="fa-solid fa-bell-slash fa-2x mb-2"></i><p>No announcements yet.</p></div>';
          return;
        }
        grid.innerHTML = cardAnnouncements.map((a, i) => `
          <div class="col-md-4" data-aos="fade-up" data-aos-delay="${i * 100}">
            <div class="announcement-card iot-card h-100">
              <div class="announcement-type-badge badge-${a.type || 'banner'}">${getAnnouncementTypeLabel(a.type)}</div>
              <h6 class="announcement-title fw-600 mt-2">${a.title}</h6>
              <p class="text-muted text-sm mb-2">${stripHtml(a.content).slice(0, 120)}${stripHtml(a.content).length > 120 ? '...' : ''}</p>
              <div class="announcement-meta">
                <i class="fa-solid fa-clock text-muted me-1"></i>
                <span class="text-muted text-xs">${timeAgo(a.createdAt)}</span>
              </div>
            </div>
          </div>
        `).join('');
      }

      // Check for popup announcement
      const popupAnnouncement = announcements.find(a => a.type === 'popup' && a.isActive);
      if (popupAnnouncement && !sessionStorage.getItem('popupShown')) {
        setTimeout(() => {
          document.getElementById('announcementModalTitle').textContent = popupAnnouncement.title;
          document.getElementById('announcementModalBody').innerHTML = popupAnnouncement.content;
          const modal = new bootstrap.Modal(document.getElementById('announcementModal'));
          modal.show();
          sessionStorage.setItem('popupShown', 'true');
        }, 3000);
      }
    } catch (err) {
      console.warn('Announcements load failed:', err.message);
    }
  }

  /* =========================================================
   * LOAD UPCOMING EVENTS
   * ========================================================= */
  async function loadUpcomingEvents() {
    try {
      const res = await fetch(`${API_BASE}/events?status=published&limit=3&sort=-date`);
      if (!res.ok) throw new Error('Events unavailable');
      const { data } = await res.json();
      const events = Array.isArray(data) ? data : (data.events || []);

      const grid = document.getElementById('upcomingEventsGrid');
      if (!grid) return;

      if (events.length === 0) {
        grid.innerHTML = `
          <div class="col-12 text-center py-5">
            <i class="fa-solid fa-calendar fa-3x text-muted mb-3"></i>
            <h5 class="text-muted">No upcoming events at the moment</h5>
            <p class="text-muted">Check back soon for exciting new events!</p>
          </div>
        `;
        return;
      }

      grid.innerHTML = events.map((event, i) => renderEventCard(event, i)).join('');
    } catch (err) {
      console.warn('Events load failed:', err.message);
      document.getElementById('upcomingEventsGrid').innerHTML = '<div class="col-12 text-center py-4 text-muted">Failed to load events. Please try again later.</div>';
    }
  }

  function renderEventCard(event, index = 0) {
    const isOpen = event.isRegistrationOpen;
    const statusColor = isOpen ? 'success' : (event.status === 'completed' ? 'secondary' : 'warning');
    const statusText = isOpen ? 'Registration Open' : (event.status === 'completed' ? 'Completed' : 'Coming Soon');
    const bannerUrl = event.banner || `https://picsum.photos/seed/${event.slug}/800/400`;

    return `
      <div class="col-md-4" data-aos="fade-up" data-aos-delay="${index * 100}">
        <div class="event-card iot-card h-100">
          <div class="event-card-img-wrap">
            <img src="${bannerUrl}" alt="${event.title}" class="event-card-img" loading="lazy" />
            <div class="event-card-status badge bg-${statusColor}">${statusText}</div>
            ${event.isFeatured ? '<div class="event-card-featured"><i class="fa-solid fa-star"></i></div>' : ''}
          </div>
          <div class="event-card-body">
            <div class="d-flex gap-1 flex-wrap mb-2">
              ${event.tags?.slice(0, 2).map(t => `<span class="tag-pill text-xs">${t}</span>`).join('') || ''}
            </div>
            <h5 class="event-card-title">${event.title}</h5>
            <div class="event-card-meta">
              <span><i class="fa-solid fa-calendar-days text-primary me-1"></i>${formatDate(event.date)}</span>
              <span><i class="fa-solid fa-location-dot text-accent me-1"></i>${event.venue || 'TBA'}</span>
            </div>
            <p class="event-card-desc text-muted">${event.shortDescription || stripHtml(event.description || '').slice(0, 100)}${(event.shortDescription?.length || 0) > 100 ? '...' : ''}</p>
            ${event.prizes?.length > 0 ? `<div class="event-prize-tag"><i class="fa-solid fa-trophy me-1 text-accent"></i>Prize Pool: <strong>₹${(event.prizes.reduce((s, p) => s + (p.amount || 0), 0)).toLocaleString('en-IN')}+</strong></div>` : ''}
          </div>
          <div class="event-card-footer">
            <a href="event-details.html?slug=${event.slug}" class="btn-iot-outline btn-sm">View Details</a>
            ${isOpen ? `<a href="registration.html?eventId=${event._id}" class="btn-iot-primary btn-sm">Register</a>` : '<span class="text-muted text-sm">Closed</span>'}
          </div>
        </div>
      </div>
    `;
  }

  /* =========================================================
   * LOAD ABOUT PREVIEW
   * ========================================================= */
  async function loadAboutPreview() {
    try {
      const res = await fetch(`${API_BASE}/cms?page=about`);
      if (!res.ok) return;
      const { data } = await res.json();
      if (!data?.sections) return;

      const heroSection = data.sections.find(s => s.sectionId === 'about_coe');
      if (heroSection?.content) {
        if (heroSection.content.heading) document.getElementById('aboutHeading').textContent = heroSection.content.heading;
        if (heroSection.content.description) document.getElementById('aboutDescription').textContent = stripHtml(heroSection.content.description).slice(0, 400);
        if (heroSection.content.image) {
          document.getElementById('aboutImageMain').innerHTML = `<img src="${heroSection.content.image}" alt="IoT Centre of Excellence" class="about-image" loading="lazy" />`;
        }
        if (heroSection.content.established) {
          document.getElementById('aboutBadgeYear').textContent = `Est. ${heroSection.content.established}`;
        }
      }
    } catch (err) {
      console.warn('About preview load failed:', err.message);
    }
  }

  /* =========================================================
   * LOAD GALLERY PREVIEW
   * ========================================================= */
  async function loadGalleryPreview() {
    try {
      const res = await fetch(`${API_BASE}/gallery?limit=8&isFeatured=true`);
      if (!res.ok) throw new Error('Gallery unavailable');
      const { data } = await res.json();
      const albums = Array.isArray(data) ? data : (data.albums || []);

      const wrapper = document.getElementById('gallerySwiperWrapper');
      if (!wrapper) return;

      if (albums.length === 0) {
        wrapper.innerHTML = '<div class="swiper-slide"><div class="empty-gallery-slide">No gallery images yet</div></div>';
        return;
      }

      // Collect images from albums
      const images = [];
      albums.forEach(album => {
        if (album.coverImage) {
          images.push({ url: album.coverImage.url, caption: album.albumName });
        }
        if (album.images) {
          album.images.slice(0, 2).forEach(img => images.push({ url: img.url, caption: img.caption || album.albumName }));
        }
      });

      wrapper.innerHTML = images.slice(0, 8).map(img => `
        <div class="swiper-slide">
          <div class="gallery-slide">
            <img src="${img.url}" alt="${img.caption}" class="gallery-slide-img" loading="lazy" />
            <div class="gallery-slide-overlay">
              <span class="gallery-slide-caption">${img.caption}</span>
              <i class="fa-solid fa-expand text-white fs-5"></i>
            </div>
          </div>
        </div>
      `).join('');
    } catch (err) {
      console.warn('Gallery load failed:', err.message);
    }
  }

  /* =========================================================
   * LOAD SPONSORS
   * ========================================================= */
  async function loadSponsors() {
    try {
      const res = await fetch(`${API_BASE}/cms?page=home`);
      if (!res.ok) return;
      const { data } = await res.json();
      const sponsorsSection = data?.sections?.find(s => s.sectionId === 'sponsors');
      const sponsors = sponsorsSection?.content?.sponsors || [];

      const track = document.getElementById('sponsorsTrack');
      if (!track || sponsors.length === 0) return;

      const logos = [...sponsors, ...sponsors]; // Duplicate for infinite scroll
      track.innerHTML = logos.map(s => `
        <div class="sponsor-logo-item">
          <a href="${s.url || '#'}" target="_blank" rel="noopener" aria-label="${s.name}">
            <img src="${s.logo}" alt="${s.name}" class="sponsor-logo-img" loading="lazy" />
          </a>
        </div>
      `).join('');
    } catch (err) {
      console.warn('Sponsors load failed:', err.message);
    }
  }

  /* =========================================================
   * LOAD TESTIMONIALS
   * ========================================================= */
  async function loadTestimonials() {
    try {
      const res = await fetch(`${API_BASE}/cms?page=home`);
      if (!res.ok) return;
      const { data } = await res.json();
      const testimonialsSection = data?.sections?.find(s => s.sectionId === 'testimonials');
      const testimonials = testimonialsSection?.content?.testimonials || [];

      const wrapper = document.getElementById('testimonialsSwiperWrapper');
      if (!wrapper || testimonials.length === 0) return;

      wrapper.innerHTML = testimonials.map(t => `
        <div class="swiper-slide">
          <div class="testimonial-card iot-card">
            <div class="testimonial-stars">
              ${'<i class="fa-solid fa-star text-accent"></i>'.repeat(t.rating || 5)}
            </div>
            <p class="testimonial-text">"${t.content}"</p>
            <div class="testimonial-author">
              <img src="${t.avatar || 'assets/images/default-avatar.jpg'}" alt="${t.name}" class="testimonial-avatar" loading="lazy" />
              <div>
                <div class="testimonial-name fw-600">${t.name}</div>
                <div class="testimonial-role text-muted text-sm">${t.role}, ${t.college}</div>
              </div>
            </div>
          </div>
        </div>
      `).join('');
    } catch (err) {
      console.warn('Testimonials load failed:', err.message);
    }
  }

  /* =========================================================
   * LOAD MESSAGES (FACULTY + COORDINATOR)
   * ========================================================= */
  async function loadMessages() {
    try {
      const res = await fetch(`${API_BASE}/cms?page=home`);
      if (!res.ok) return;
      const { data } = await res.json();
      const messagesSection = data?.sections?.find(s => s.sectionId === 'messages');
      const messages = messagesSection?.content?.messages || [];

      const grid = document.getElementById('messagesGrid');
      if (!grid || messages.length === 0) return;

      grid.innerHTML = messages.map((m, i) => `
        <div class="col-md-6" data-aos="fade-up" data-aos-delay="${i * 100}">
          <div class="message-card iot-card h-100">
            <div class="message-header">
              <img src="${m.photo || 'assets/images/default-avatar.jpg'}" alt="${m.name}" class="message-avatar" loading="lazy" />
              <div class="message-author-info">
                <div class="fw-700">${m.name}</div>
                <div class="text-muted text-sm">${m.designation}</div>
                <div class="text-accent text-xs">${m.role || 'Faculty Coordinator'}</div>
              </div>
              <div class="message-quote-icon"><i class="fa-solid fa-quote-left"></i></div>
            </div>
            <p class="message-text">${m.message}</p>
          </div>
        </div>
      `).join('');
    } catch (err) {
      console.warn('Messages load failed:', err.message);
    }
  }

  /* =========================================================
   * SWIPER INITIALIZATIONS
   * ========================================================= */
  function initGallerySwiper() {
    if (typeof Swiper === 'undefined') return;
    new Swiper('.gallery-swiper', {
      slidesPerView: 1,
      spaceBetween: 20,
      loop: true,
      autoplay: { delay: 4000, disableOnInteraction: false },
      pagination: { el: '.gallery-swiper .swiper-pagination', clickable: true },
      navigation: {
        nextEl: '.gallery-swiper .swiper-button-next',
        prevEl: '.gallery-swiper .swiper-button-prev',
      },
      breakpoints: {
        576: { slidesPerView: 2 },
        992: { slidesPerView: 3 },
        1200: { slidesPerView: 4 },
      },
    });
  }

  function initTestimonialsSwiper() {
    if (typeof Swiper === 'undefined') return;
    new Swiper('.testimonials-swiper', {
      slidesPerView: 1,
      spaceBetween: 24,
      loop: true,
      autoplay: { delay: 5000, disableOnInteraction: false },
      pagination: { el: '.testimonials-swiper .swiper-pagination', clickable: true },
      breakpoints: {
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      },
    });
  }

  /* =========================================================
   * ANNOUNCEMENT MARQUEE
   * ========================================================= */
  function initAnnouncementMarquee() {
    const bar = document.getElementById('announcementBar');
    if (!bar) return;
    bar.style.display = 'flex';
  }

  /* =========================================================
   * NEWSLETTER FORM
   * ========================================================= */
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const email = document.getElementById('newsletterEmail').value;
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('Please enter a valid email address', 'error');
        return;
      }
      try {
        // Placeholder: would call newsletter API endpoint
        showToast('Thank you for subscribing! 🎉', 'success');
        newsletterForm.reset();
      } catch (err) {
        showToast('Subscription failed. Please try again.', 'error');
      }
    });
  }

  /* =========================================================
   * SEARCH OVERLAY
   * ========================================================= */
  const searchToggle = document.getElementById('searchToggle');
  const searchOverlay = document.getElementById('searchOverlay');
  const searchClose = document.getElementById('searchClose');
  const searchInput = document.getElementById('globalSearchInput');

  if (searchToggle) {
    searchToggle.addEventListener('click', () => {
      searchOverlay.classList.add('active');
      searchOverlay.setAttribute('aria-hidden', 'false');
      setTimeout(() => searchInput?.focus(), 200);
    });
  }

  if (searchClose) {
    searchClose.addEventListener('click', () => {
      searchOverlay.classList.remove('active');
      searchOverlay.setAttribute('aria-hidden', 'true');
    });
  }

  // Close on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchOverlay?.classList.contains('active')) {
      searchOverlay.classList.remove('active');
    }
  });

  let searchDebounce = null;
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      clearTimeout(searchDebounce);
      searchDebounce = setTimeout(() => performGlobalSearch(searchInput.value), 400);
    });
  }

  async function performGlobalSearch(query) {
    const resultsEl = document.getElementById('searchResults');
    if (!query.trim() || query.length < 2) {
      resultsEl.innerHTML = '';
      return;
    }

    resultsEl.innerHTML = '<div class="text-center text-white py-3"><i class="fa-solid fa-spinner fa-spin me-2"></i>Searching...</div>';

    try {
      const res = await fetch(`${API_BASE}/events?search=${encodeURIComponent(query)}&limit=5`);
      const { data } = await res.json();
      const results = Array.isArray(data) ? data : (data.events || []);

      if (results.length === 0) {
        resultsEl.innerHTML = '<div class="text-white text-center py-3">No results found</div>';
        return;
      }

      resultsEl.innerHTML = `
        <div class="search-results-list">
          <div class="search-results-heading text-white-50 text-sm mb-2">Events</div>
          ${results.map(e => `
            <a href="event-details.html?slug=${e.slug}" class="search-result-item">
              <div class="search-result-icon"><i class="fa-solid fa-calendar-days"></i></div>
              <div>
                <div class="text-white fw-500">${e.title}</div>
                <div class="text-white-50 text-sm">${formatDate(e.date)} · ${e.venue || 'TBA'}</div>
              </div>
            </a>
          `).join('')}
          <a href="events.html?search=${encodeURIComponent(query)}" class="search-view-all text-accent">View all results →</a>
        </div>
      `;
    } catch (err) {
      resultsEl.innerHTML = '<div class="text-white text-center py-3">Search failed. Try again.</div>';
    }
  }

  /* =========================================================
   * HELPER UTILITIES
   * ========================================================= */
  function formatDate(dateStr) {
    if (!dateStr) return 'TBA';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  function stripHtml(html) {
    return html?.replace(/<[^>]*>/g, '') || '';
  }

  function timeAgo(dateStr) {
    if (!dateStr) return '';
    const seconds = Math.floor((new Date() - new Date(dateStr)) / 1000);
    if (seconds < 60) return 'Just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days < 30) return `${days}d ago`;
    return formatDate(dateStr);
  }

  function getAnnouncementTypeLabel(type) {
    const labels = { banner: 'Banner', scrolling: 'News', popup: 'Important', event_specific: 'Event Update' };
    return labels[type] || 'Announcement';
  }

  // Global showToast fallback if main.js hasn't loaded
  if (typeof showToast === 'undefined') {
    window.showToast = function (message, type = 'success') {
      console.log(`[${type.toUpperCase()}] ${message}`);
    };
  }

})();
