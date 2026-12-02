// script.js
/* ============================================
   Premium Portfolio Website - JavaScript
   Featuring: Smooth Animations, Interactions, Particle Effects
   ============================================ */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  console.log('Premium Portfolio Website Loaded');
  
  // Initialize all components
  initLoadingScreen();
  initParticles();
  initCustomCursor();
  initScrollAnimations();
  initNavigation();
  initThemeToggle();
  initSkillProgress();
  initProjectModal();
  initContactForm();
  initBackToTop();
  initCounterAnimations();
  initFloatingElements();
  
  // Add some console art for fun
  console.log(`
  ╔══════════════════════════════════════════════════╗
  ║                                                  ║
  ║      Fairuj_Creation Portfolio Website           ║
  ║           Premium Edition                        ║
  ║                                                  ║
  ║      Designed with ❤️ by Fairuj Mahmud           ║
  ║                                                  ║
  ╚══════════════════════════════════════════════════╝
  `);
});

// ==================== LOADING SCREEN ====================
function initLoadingScreen() {
  const loadingScreen = document.querySelector('.loading-screen');
  
  // Simulate loading with a timeout
  setTimeout(() => {
    loadingScreen.classList.add('fade-out');
    
    // Remove from DOM after animation completes
    setTimeout(() => {
      loadingScreen.style.display = 'none';
      
      // Trigger initial animations for page content
      animateOnScroll();
    }, 1000);
  }, 2500); // Adjust this time based on actual loading needs
}

// ==================== PARTICLE BACKGROUND ====================
function initParticles() {
  const particlesContainer = document.getElementById('particles');
  const particleCount = window.innerWidth < 768 ? 30 : 60;
  
  for (let i = 0; i < particleCount; i++) {
    createParticle(particlesContainer);
  }
  
  function createParticle(container) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    // Random size between 1px and 3px
    const size = Math.random() * 2 + 1;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    
    // Random position
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    
    // Random animation duration and delay
    const duration = Math.random() * 20 + 10;
    const delay = Math.random() * 5;
    
    // Apply animation
    particle.style.animation = `floatParticle ${duration}s ease-in-out ${delay}s infinite`;
    
    // Add to container
    container.appendChild(particle);
  }
  
  // Add CSS for particle animation
  const style = document.createElement('style');
  style.textContent = `
    .particle {
      position: absolute;
      background-color: rgba(108, 99, 255, 0.5);
      border-radius: 50%;
      pointer-events: none;
      z-index: 1;
    }
    
    @keyframes floatParticle {
      0%, 100% {
        transform: translateY(0) translateX(0);
        opacity: 0.5;
      }
      25% {
        transform: translateY(-20px) translateX(10px);
        opacity: 0.8;
      }
      50% {
        transform: translateY(-10px) translateX(20px);
        opacity: 0.5;
      }
      75% {
        transform: translateY(-30px) translateX(-10px);
        opacity: 0.8;
      }
    }
  `;
  document.head.appendChild(style);
}

// ==================== CUSTOM CURSOR ====================
function initCustomCursor() {
  const cursor = document.querySelector('.cursor');
  const follower = document.querySelector('.cursor-follower');
  
  // Only enable on non-touch devices
  if (window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
      
      setTimeout(() => {
        follower.style.left = e.clientX + 'px';
        follower.style.top = e.clientY + 'px';
      }, 100);
    });
    
    // Change cursor on hoverable elements
    const hoverables = document.querySelectorAll('a, button, .skill-card, .project-card, .timeline-content, .tool-item');
    
    hoverables.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.width = '20px';
        cursor.style.height = '20px';
        cursor.style.backgroundColor = 'rgba(108, 99, 255, 0.5)';
        
        follower.style.width = '60px';
        follower.style.height = '60px';
        follower.style.borderColor = 'rgba(108, 99, 255, 0.3)';
      });
      
      el.addEventListener('mouseleave', () => {
        cursor.style.width = '8px';
        cursor.style.height = '8px';
        cursor.style.backgroundColor = 'var(--color-primary)';
        
        follower.style.width = '40px';
        follower.style.height = '40px';
      });
    });
  } else {
    // Hide custom cursor on touch devices
    cursor.style.display = 'none';
    follower.style.display = 'none';
  }
}

// ==================== SCROLL ANIMATIONS ====================
function initScrollAnimations() {
  // Add CSS for animation once
  const style = document.createElement('style');
  style.textContent = `
    .skill-card, .project-card, .timeline-item, .tool-item, .domain-card, .stat-item {
      opacity: 0;
      transform: translateY(30px);
      transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .skill-card.animate-in, 
    .project-card.animate-in, 
    .timeline-item.animate-in, 
    .tool-item.animate-in, 
    .domain-card.animate-in,
    .stat-item.animate-in {
      opacity: 1;
      transform: translateY(0);
    }
    
    /* Stagger animations for grid items */
    .skill-card:nth-child(2) { transition-delay: 0.1s; }
    .skill-card:nth-child(3) { transition-delay: 0.2s; }
    .skill-card:nth-child(4) { transition-delay: 0.3s; }
    .skill-card:nth-child(5) { transition-delay: 0.4s; }
    .skill-card:nth-child(6) { transition-delay: 0.5s; }
    
    .project-card:nth-child(2), .project-card:nth-child(5) { transition-delay: 0.15s; }
    .project-card:nth-child(3), .project-card:nth-child(6) { transition-delay: 0.3s; }
  `;
  document.head.appendChild(style);

  // Add scroll event listener
  window.addEventListener('scroll', () => {
    animateOnScroll();
    updateHeaderOnScroll();
  });
  
  // Initial trigger
  animateOnScroll();
}

function animateOnScroll() {
  const animatedElements = document.querySelectorAll('.skill-card, .project-card, .timeline-item, .tool-item, .domain-card, .stat-item');
  
  animatedElements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    
    if (elementTop < windowHeight * 0.85) {
      el.classList.add('animate-in');
    }
  });
}

function updateHeaderOnScroll() {
  const header = document.querySelector('.header');
  const scrollPosition = window.scrollY;
  
  if (scrollPosition > 100) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

// ==================== NAVIGATION ====================
function initNavigation() {
  const menuToggle = document.getElementById('menuToggle');
  const navList = document.querySelector('.nav-list');
  const navLinks = document.querySelectorAll('.nav-link');
  
  // Toggle mobile menu
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navList.classList.toggle('active');
    });
  }
  
  // Close mobile menu when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navList.classList.remove('active');
      
      // Update active link
      navLinks.forEach(item => item.classList.remove('active'));
      link.classList.add('active');
    });
  });
  
  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetElement.offsetTop - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ==================== THEME TOGGLE ====================
function initThemeToggle() {
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = themeToggle.querySelector('i');
  
  // Check for saved theme preference
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme) {
    document.body.classList.add(savedTheme);
    updateThemeIcon(savedTheme);
  }
  
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    
    const currentTheme = document.body.classList.contains('light-theme') ? 'light-theme' : '';
    localStorage.setItem('portfolio-theme', currentTheme);
    
    updateThemeIcon(currentTheme);
  });
  
  function updateThemeIcon(theme) {
    if (theme === 'light-theme') {
      themeIcon.classList.remove('fa-moon');
      themeIcon.classList.add('fa-sun');
    } else {
      themeIcon.classList.remove('fa-sun');
      themeIcon.classList.add('fa-moon');
    }
  }
}

// ==================== SKILL PROGRESS BARS ====================
function initSkillProgress() {
  const progressBars = document.querySelectorAll('.progress-bar');
  
  // Animate progress bars when they come into view
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const progressBar = entry.target;
        const width = progressBar.getAttribute('data-width');
        
        // Set the width with animation
        setTimeout(() => {
          progressBar.style.width = `${width}%`;
        }, 300);
        
        // Animate the counter
        const valueElement = progressBar.nextElementSibling;
        if (valueElement && valueElement.classList.contains('progress-value')) {
          animateCounter(valueElement, 0, parseInt(width), 1500);
        }
        
        // Stop observing after animation
        observer.unobserve(progressBar);
      }
    });
  }, { threshold: 0.5 });
  
  progressBars.forEach(bar => observer.observe(bar));
  
  // Skill category tabs
  const categoryTabs = document.querySelectorAll('.category-tab');
  const categoryPanes = document.querySelectorAll('.category-pane');
  
  categoryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const category = tab.getAttribute('data-category');
      
      // Update active tab
      categoryTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      // Show corresponding pane
      categoryPanes.forEach(pane => {
        pane.classList.remove('active');
        if (pane.id === category) {
          pane.classList.add('active');
        }
      });
    });
  });
}

// ==================== PROJECT MODAL & MINI PROJECTS ====================
function initProjectModal() {
  const projectCards = document.querySelectorAll('.project-card[data-project]');
  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalTitle = document.getElementById('modalProjectTitle');
  const modalTags = document.getElementById('modalProjectTags');
  const modalDescription = document.getElementById('modalProjectDescription');
  const modalStage = document.getElementById('modalPreviewStage');
  const modalLiveBtn = document.getElementById('modalLiveLink');
  const modalCodeBtn = document.getElementById('modalCodeLink');

  let activeProjectId = null;
  let activeCleanup = null;

  const projects = {
    1: {
      title: 'E-Commerce ROI Calculator',
      tags: ['SEO', 'PPC', 'Analytics', 'Live Tool'],
      description: 'Interactive ad spend & conversion calculator built for an e-commerce growth campaign that scaled online sales by 240% in 6 months. Adjust the numbers on the left to project revenue and ROAS.',
      code: `function calculateROI(budget, cpc, convRate, aov) {
  const clicks = budget / cpc;
  const orders = clicks * (convRate / 100);
  const revenue = orders * aov;
  const roas = budget > 0 ? (revenue / budget).toFixed(2) : '0.00';
  return { orders: Math.round(orders), revenue: Math.round(revenue), roas };
}`,
      mountDemo(container) {
        container.innerHTML = `
          <div class="mini-app">
            <div class="mini-app-bar">
              <span><i class="fas fa-chart-line"></i> Campaign ROI Simulator</span>
              <span class="mini-app-badge">Live Interactive</span>
            </div>
            <div class="mini-grid-2">
              <div class="mini-field">
                <label>Ad Budget ($)</label>
                <input type="number" id="roiBudget" value="2500" min="100" step="100">
              </div>
              <div class="mini-field">
                <label>Avg CPC ($)</label>
                <input type="number" id="roiCpc" value="0.75" min="0.1" step="0.05">
              </div>
              <div class="mini-field">
                <label>Conversion Rate (%)</label>
                <input type="number" id="roiConv" value="3.2" min="0.1" max="100" step="0.1">
              </div>
              <div class="mini-field">
                <label>Avg Order Value ($)</label>
                <input type="number" id="roiAov" value="85" min="5" step="5">
              </div>
            </div>
            <div class="mini-grid-3">
              <div class="mini-stat-box">
                <small>Est. Orders</small>
                <strong id="roiOrders">107</strong>
              </div>
              <div class="mini-stat-box">
                <small>Revenue</small>
                <strong id="roiRevenue">$9,067</strong>
              </div>
              <div class="mini-stat-box">
                <small>ROAS</small>
                <strong id="roiRoas">3.6x</strong>
              </div>
            </div>
          </div>
        `;

        const inputs = ['roiBudget', 'roiCpc', 'roiConv', 'roiAov'].map(id => container.querySelector('#' + id));
        const update = () => {
          const budget = Math.max(0, parseFloat(inputs[0].value) || 0);
          const cpc = Math.max(0.05, parseFloat(inputs[1].value) || 0.5);
          const conv = Math.max(0, parseFloat(inputs[2].value) || 0);
          const aov = Math.max(0, parseFloat(inputs[3].value) || 0);
          const orders = Math.round((budget / cpc) * (conv / 100));
          const revenue = Math.round(orders * aov);
          const roas = budget > 0 ? (revenue / budget).toFixed(1) : '0.0';
          container.querySelector('#roiOrders').textContent = orders.toLocaleString();
          container.querySelector('#roiRevenue').textContent = '$' + revenue.toLocaleString();
          container.querySelector('#roiRoas').textContent = roas + 'x';
        };
        inputs.forEach(inp => inp.addEventListener('input', update));
        update();
      }
    },
    2: {
      title: 'Corporate Website Redesign',
      tags: ['HTML/CSS', 'JavaScript', 'UI/UX', 'Performance'],
      description: 'Interactive landing page & performance studio showcasing modular accent themes, layout density switching, and 50% faster asset delivery.',
      code: `const themes = {
  indigo: { accent: '#6c63ff', score: '99/100', load: '0.7s' },
  teal:   { accent: '#36d1dc', score: '98/100', load: '0.8s' },
  coral:  { accent: '#ff6584', score: '99/100', load: '0.6s' }
};
function applyAccent(key) {
  card.style.borderColor = themes[key].accent;
}`,
      mountDemo(container) {
        container.innerHTML = `
          <div class="mini-app">
            <div class="mini-app-bar">
              <span><i class="fas fa-desktop"></i> Landing Theme Studio</span>
              <span class="mini-app-badge" id="webPerfBadge">99/100 Speed</span>
            </div>
            <div id="webPreviewBox" style="background: var(--color-surface); border: 2px solid #6c63ff; border-radius: 10px; padding: 16px; transition: all 0.25s ease;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                <strong id="webBrandTitle" style="font-size:0.95rem;">ApexCorp Digital</strong>
                <span id="webLoadTime" style="font-size:0.75rem; color:#22c55e; font-weight:700;">0.7s FCP</span>
              </div>
              <p id="webHeroCopy" style="font-size:0.85rem; margin-bottom:12px; color:var(--color-text-muted);">Modern enterprise web architecture built for speed and conversion.</p>
              <button type="button" id="webCtaBtn" class="mini-btn primary" style="background:#6c63ff; border-color:#6c63ff;">Get Started</button>
            </div>
            <div class="mini-field">
              <label>Switch Brand Accent</label>
              <div class="mini-btn-row">
                <button type="button" class="mini-btn" data-accent="#6c63ff" data-speed="0.7s FCP">Indigo</button>
                <button type="button" class="mini-btn" data-accent="#36d1dc" data-speed="0.8s FCP">Cyan</button>
                <button type="button" class="mini-btn" data-accent="#ff6584" data-speed="0.6s FCP">Coral</button>
              </div>
            </div>
            <div class="mini-field">
              <label>Custom Headline Preview</label>
              <input type="text" id="webHeadlineInput" value="Modern enterprise web architecture built for speed.">
            </div>
          </div>
        `;

        const box = container.querySelector('#webPreviewBox');
        const cta = container.querySelector('#webCtaBtn');
        const loadEl = container.querySelector('#webLoadTime');
        const copyEl = container.querySelector('#webHeroCopy');
        const inputEl = container.querySelector('#webHeadlineInput');

        container.querySelectorAll('[data-accent]').forEach(btn => {
          btn.addEventListener('click', () => {
            const color = btn.getAttribute('data-accent');
            box.style.borderColor = color;
            cta.style.background = color;
            cta.style.borderColor = color;
            loadEl.textContent = btn.getAttribute('data-speed');
          });
        });

        inputEl.addEventListener('input', () => {
          copyEl.textContent = inputEl.value || 'Enter a headline to preview...';
        });
      }
    },
    3: {
      title: 'Startup Brand Kit Generator',
      tags: ['Branding', 'Color Systems', 'Identity', 'Generator'],
      description: 'Complete brand kit sandbox for startups. Type any brand name to generate its monogram badge and cycle through curated color palettes—click any swatch to copy its hex code.',
      code: `const palettes = [
  ['#6C63FF', '#36D1DC', '#FF6584', '#16162A'],
  ['#0EA5E9', '#22C55E', '#F59E0B', '#0F172A'],
  ['#EC4899', '#8B5CF6', '#06B6D4', '#18181B']
];
function getInitials(name) {
  return name.trim().split(/\\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
}`,
      mountDemo(container) {
        const palettes = [
          ['#6C63FF', '#36D1DC', '#FF6584', '#16162A'],
          ['#0EA5E9', '#22C55E', '#F59E0B', '#0F172A'],
          ['#EC4899', '#8B5CF6', '#06B6D4', '#18181B'],
          ['#10B981', '#3B82F6', '#F97316', '#111827']
        ];
        let paletteIdx = 0;

        container.innerHTML = `
          <div class="mini-app">
            <div class="mini-app-bar">
              <span><i class="fas fa-palette"></i> Brand Identity Studio</span>
              <span class="mini-app-badge" id="brandCopyStatus">Click swatch to copy</span>
            </div>
            <div style="display:flex; align-items:center; gap:14px; background:var(--color-surface); padding:14px; border-radius:10px; border:1px solid var(--color-border);">
              <div id="brandMonogram" style="width:54px; height:54px; border-radius:12px; display:flex; align-items:center; justify-content:center; font-family:var(--font-heading); font-weight:900; font-size:1.25rem; color:#fff; background:linear-gradient(135deg,#6C63FF,#36D1DC);">FC</div>
              <div>
                <strong id="brandPreviewName" style="display:block; font-size:1.05rem;">Fairuj Creation</strong>
                <small style="color:var(--color-text-muted);">Brand Mark &amp; Palette</small>
              </div>
            </div>
            <div class="mini-field">
              <label>Startup Name</label>
              <input type="text" id="brandNameInput" value="Fairuj Creation" maxlength="24">
            </div>
            <div class="mini-swatches-row" id="brandSwatchRow"></div>
            <button type="button" class="mini-btn primary" id="brandShuffleBtn">
              <i class="fas fa-random"></i> Generate Palette
            </button>
          </div>
        `;

        const nameInput = container.querySelector('#brandNameInput');
        const monogram = container.querySelector('#brandMonogram');
        const previewName = container.querySelector('#brandPreviewName');
        const swatchRow = container.querySelector('#brandSwatchRow');
        const statusEl = container.querySelector('#brandCopyStatus');

        const renderSwatches = () => {
          const colors = palettes[paletteIdx];
          monogram.style.background = `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`;
          swatchRow.innerHTML = '';
          colors.forEach(hex => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'mini-swatch';
            btn.style.backgroundColor = hex;
            btn.textContent = hex;
            btn.addEventListener('click', () => {
              if (navigator.clipboard) {
                navigator.clipboard.writeText(hex).catch(() => {});
              }
              statusEl.textContent = `Copied ${hex}!`;
              setTimeout(() => { statusEl.textContent = 'Click swatch to copy'; }, 1500);
            });
            swatchRow.appendChild(btn);
          });
        };

        nameInput.addEventListener('input', () => {
          const val = nameInput.value.trim() || 'Brand';
          previewName.textContent = val;
          const initials = val.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
          monogram.textContent = initials || 'FC';
        });

        container.querySelector('#brandShuffleBtn').addEventListener('click', () => {
          paletteIdx = (paletteIdx + 1) % palettes.length;
          renderSwatches();
        });

        renderSwatches();
      }
    },
    4: {
      title: 'Pomodoro Focus Timer',
      tags: ['JavaScript', 'Timer API', 'Productivity', 'Web App'],
      description: 'A working focus & break countdown timer built in vanilla JavaScript. Switch between 25-minute Focus sessions and 5-minute Short Breaks with live progress tracking.',
      code: `let seconds = 25 * 60;
const timer = setInterval(() => {
  if (seconds <= 0) return clearInterval(timer);
  seconds--;
  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');
  display.textContent = \`\${mins}:\${secs}\`;
}, 1000);`,
      mountDemo(container) {
        let modeSeconds = 25 * 60;
        let remaining = modeSeconds;
        let intervalId = null;

        container.innerHTML = `
          <div class="mini-app">
            <div class="mini-app-bar">
              <span><i class="fas fa-stopwatch"></i> Focus Session Timer</span>
              <span class="mini-app-badge" id="pomoStatus">Ready</span>
            </div>
            <div class="mini-btn-row" style="justify-content:center;">
              <button type="button" class="mini-btn primary" id="pomoFocusBtn">Focus (25m)</button>
              <button type="button" class="mini-btn" id="pomoBreakBtn">Short Break (5m)</button>
            </div>
            <div class="mini-timer-display" id="pomoDisplay">25:00</div>
            <div class="mini-progress-track">
              <div class="mini-progress-fill" id="pomoBar" style="width: 100%;"></div>
            </div>
            <div class="mini-btn-row" style="justify-content:center; margin-top:6px;">
              <button type="button" class="mini-btn primary" id="pomoStartBtn">Start</button>
              <button type="button" class="mini-btn" id="pomoPauseBtn">Pause</button>
              <button type="button" class="mini-btn" id="pomoResetBtn">Reset</button>
            </div>
          </div>
        `;

        const display = container.querySelector('#pomoDisplay');
        const bar = container.querySelector('#pomoBar');
        const status = container.querySelector('#pomoStatus');
        const focusBtn = container.querySelector('#pomoFocusBtn');
        const breakBtn = container.querySelector('#pomoBreakBtn');

        const render = () => {
          const m = String(Math.floor(remaining / 60)).padStart(2, '0');
          const s = String(remaining % 60).padStart(2, '0');
          display.textContent = `${m}:${s}`;
          bar.style.width = `${Math.round((remaining / modeSeconds) * 100)}%`;
        };

        const stopTimer = () => {
          if (intervalId) {
            clearInterval(intervalId);
            intervalId = null;
          }
        };

        container.querySelector('#pomoStartBtn').addEventListener('click', () => {
          if (intervalId) return;
          status.textContent = 'Running';
          intervalId = setInterval(() => {
            if (remaining > 0) {
              remaining--;
              render();
            } else {
              stopTimer();
              status.textContent = 'Completed!';
            }
          }, 1000);
        });

        container.querySelector('#pomoPauseBtn').addEventListener('click', () => {
          stopTimer();
          status.textContent = 'Paused';
        });

        container.querySelector('#pomoResetBtn').addEventListener('click', () => {
          stopTimer();
          remaining = modeSeconds;
          status.textContent = 'Ready';
          render();
        });

        focusBtn.addEventListener('click', () => {
          stopTimer();
          modeSeconds = 25 * 60;
          remaining = modeSeconds;
          focusBtn.classList.add('primary');
          breakBtn.classList.remove('primary');
          status.textContent = 'Ready';
          render();
        });

        breakBtn.addEventListener('click', () => {
          stopTimer();
          modeSeconds = 5 * 60;
          remaining = modeSeconds;
          breakBtn.classList.add('primary');
          focusBtn.classList.remove('primary');
          status.textContent = 'Break Ready';
          render();
        });

        return () => stopTimer();
      }
    },
    5: {
      title: 'Quick Expense Tracker',
      tags: ['JavaScript', 'State', 'Finance', 'Mini App'],
      description: 'Lightweight income & expense ledger for freelancers and agencies. Add project retainers or ad spend entries below to watch your net balance update immediately.',
      code: `const entries = [{ label: 'Client Retainer', amount: 1200 }];
function addEntry(label, amount) {
  entries.unshift({ id: Date.now(), label, amount });
  const balance = entries.reduce((sum, item) => sum + item.amount, 0);
  return balance;
}`,
      mountDemo(container) {
        const entries = [
          { id: 1, label: 'Client Retainer', amount: 1200 },
          { id: 2, label: 'Meta Ad Spend', amount: -340 },
          { id: 3, label: 'SEO Audit', amount: 450 }
        ];

        container.innerHTML = `
          <div class="mini-app">
            <div class="mini-app-bar">
              <span><i class="fas fa-wallet"></i> Project Cashflow Ledger</span>
              <span class="mini-app-badge" id="ledgerBalance">Net: $1,310</span>
            </div>
            <div class="mini-grid-3">
              <div class="mini-field">
                <label>Item</label>
                <input type="text" id="ledgerLabel" placeholder="e.g. Logo Fee">
              </div>
              <div class="mini-field">
                <label>Amount ($)</label>
                <input type="number" id="ledgerAmount" placeholder="250" min="1">
              </div>
              <div class="mini-field">
                <label>Type</label>
                <select id="ledgerType">
                  <option value="in">Income (+)</option>
                  <option value="out">Expense (-)</option>
                </select>
              </div>
            </div>
            <button type="button" class="mini-btn primary" id="ledgerAddBtn">Add Entry</button>
            <div class="mini-ledger-list" id="ledgerList"></div>
          </div>
        `;

        const listEl = container.querySelector('#ledgerList');
        const balanceEl = container.querySelector('#ledgerBalance');
        const labelInput = container.querySelector('#ledgerLabel');
        const amountInput = container.querySelector('#ledgerAmount');
        const typeSelect = container.querySelector('#ledgerType');

        const render = () => {
          const total = entries.reduce((acc, item) => acc + item.amount, 0);
          balanceEl.textContent = `Net: ${total < 0 ? '-' : ''}$${Math.abs(total).toLocaleString()}`;
          listEl.innerHTML = '';

          entries.forEach(item => {
            const row = document.createElement('div');
            row.className = 'mini-ledger-item';

            const left = document.createElement('span');
            left.textContent = item.label;

            const right = document.createElement('div');
            const amt = document.createElement('span');
            amt.className = item.amount >= 0 ? 'amount-pos' : 'amount-neg';
            amt.textContent = `${item.amount >= 0 ? '+' : '-'}$${Math.abs(item.amount).toLocaleString()}`;

            const del = document.createElement('button');
            del.type = 'button';
            del.className = 'mini-del-btn';
            del.innerHTML = '<i class="fas fa-trash-alt"></i>';
            del.addEventListener('click', () => {
              const idx = entries.findIndex(e => e.id === item.id);
              if (idx !== -1) {
                entries.splice(idx, 1);
                render();
              }
            });

            right.appendChild(amt);
            right.appendChild(del);
            row.appendChild(left);
            row.appendChild(right);
            listEl.appendChild(row);
          });
        };

        container.querySelector('#ledgerAddBtn').addEventListener('click', () => {
          const label = labelInput.value.trim();
          const rawAmount = parseFloat(amountInput.value);
          if (!label || isNaN(rawAmount) || rawAmount <= 0) return;
          const signedAmount = typeSelect.value === 'out' ? -Math.round(rawAmount) : Math.round(rawAmount);
          entries.unshift({ id: Date.now(), label, amount: signedAmount });
          labelInput.value = '';
          amountInput.value = '';
          render();
        });

        render();
      }
    },
    6: {
      title: 'UTM Campaign Link Builder',
      tags: ['Marketing', 'URL API', 'SEO', 'Utility'],
      description: 'Practical digital marketing tool to build clean, properly encoded UTM tracking links for Google Ads, Instagram, or email campaigns with one-click copy.',
      code: `function buildUtmUrl(base, source, medium, campaign) {
  const url = new URL(base);
  if (source) url.searchParams.set('utm_source', source);
  if (medium) url.searchParams.set('utm_medium', medium);
  if (campaign) url.searchParams.set('utm_campaign', campaign);
  return url.toString();
}`,
      mountDemo(container) {
        container.innerHTML = `
          <div class="mini-app">
            <div class="mini-app-bar">
              <span><i class="fas fa-link"></i> UTM Campaign Generator</span>
              <span class="mini-app-badge">URL Builder</span>
            </div>
            <div class="mini-field">
              <label>Destination URL</label>
              <input type="url" id="utmBase" value="https://fairujcreation.com">
            </div>
            <div class="mini-grid-3">
              <div class="mini-field">
                <label>Source</label>
                <input type="text" id="utmSource" value="google">
              </div>
              <div class="mini-field">
                <label>Medium</label>
                <input type="text" id="utmMedium" value="cpc">
              </div>
              <div class="mini-field">
                <label>Campaign</label>
                <input type="text" id="utmCampaign" value="winter_launch">
              </div>
            </div>
            <div class="mini-output-url" id="utmOutput"></div>
            <button type="button" class="mini-btn primary" id="utmCopyBtn">
              <i class="fas fa-copy"></i> Copy Trackable Link
            </button>
          </div>
        `;

        const baseInput = container.querySelector('#utmBase');
        const sourceInput = container.querySelector('#utmSource');
        const mediumInput = container.querySelector('#utmMedium');
        const campaignInput = container.querySelector('#utmCampaign');
        const outputEl = container.querySelector('#utmOutput');
        const copyBtn = container.querySelector('#utmCopyBtn');

        const build = () => {
          let urlText = baseInput.value.trim() || 'https://fairujcreation.com';
          if (!/^https?:\/\//i.test(urlText)) urlText = 'https://' + urlText;
          try {
            const url = new URL(urlText);
            if (sourceInput.value.trim()) url.searchParams.set('utm_source', sourceInput.value.trim());
            if (mediumInput.value.trim()) url.searchParams.set('utm_medium', mediumInput.value.trim());
            if (campaignInput.value.trim()) url.searchParams.set('utm_campaign', campaignInput.value.trim());
            outputEl.textContent = url.toString();
          } catch {
            outputEl.textContent = 'Enter a valid URL (e.g. https://example.com)';
          }
        };

        [baseInput, sourceInput, mediumInput, campaignInput].forEach(el => el.addEventListener('input', build));

        copyBtn.addEventListener('click', () => {
          const text = outputEl.textContent;
          if (navigator.clipboard) {
            navigator.clipboard.writeText(text).catch(() => {});
          }
          copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
          setTimeout(() => {
            copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copy Trackable Link';
          }, 1500);
        });

        build();
      }
    }
  };

  function runCleanup() {
    if (typeof activeCleanup === 'function') {
      activeCleanup();
      activeCleanup = null;
    }
  }

  function showLiveDemo(project) {
    runCleanup();
    modalLiveBtn.classList.remove('btn-secondary');
    modalLiveBtn.classList.add('btn-primary');
    modalCodeBtn.classList.remove('btn-primary');
    modalCodeBtn.classList.add('btn-secondary');
    activeCleanup = project.mountDemo(modalStage);
  }

  function showCodeView(project) {
    runCleanup();
    modalCodeBtn.classList.remove('btn-secondary');
    modalCodeBtn.classList.add('btn-primary');
    modalLiveBtn.classList.remove('btn-primary');
    modalLiveBtn.classList.add('btn-secondary');

    modalStage.innerHTML = '';
    const wrapper = document.createElement('div');
    wrapper.className = 'mini-app';
    const bar = document.createElement('div');
    bar.className = 'mini-app-bar';
    bar.innerHTML = '<span><i class="fas fa-code"></i> Source Snippet</span><span class="mini-app-badge">JavaScript</span>';
    const pre = document.createElement('pre');
    pre.className = 'mini-code-view';
    pre.textContent = project.code;
    wrapper.appendChild(bar);
    wrapper.appendChild(pre);
    modalStage.appendChild(wrapper);
  }

  function openProject(projectId) {
    const project = projects[projectId];
    if (!project) return;

    activeProjectId = projectId;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;

    modalTags.innerHTML = '';
    project.tags.forEach(tag => {
      const tagElement = document.createElement('span');
      tagElement.textContent = tag;
      tagElement.className = 'project-tech-tag';
      modalTags.appendChild(tagElement);
    });

    showLiveDemo(project);
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      const projectId = card.getAttribute('data-project');
      openProject(projectId);
    });
  });

  modalLiveBtn.addEventListener('click', () => {
    if (activeProjectId && projects[activeProjectId]) {
      showLiveDemo(projects[activeProjectId]);
    }
  });

  modalCodeBtn.addEventListener('click', () => {
    if (activeProjectId && projects[activeProjectId]) {
      showCodeView(projects[activeProjectId]);
    }
  });

  // Close modal
  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Close modal with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

  function closeModal() {
    runCleanup();
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  // Add CSS for modal tags
  const style = document.createElement('style');
  style.textContent = `
    .project-tech-tag {
      display: inline-block;
      background-color: rgba(108, 99, 255, 0.1);
      color: var(--color-primary);
      padding: 5px 12px;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 600;
      margin-right: 8px;
      margin-bottom: 8px;
    }
  `;
  document.head.appendChild(style);
}

// ==================== CONTACT FORM ====================
function initContactForm() {
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
      e.preventDefault();

      const submitBtn = contactForm.querySelector('.submit-btn');
      const submitSpan = submitBtn ? submitBtn.querySelector('span') : null;
      const originalLabel = submitSpan ? submitSpan.textContent : 'Send Message';

      const formData = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        subject: document.getElementById('subject').value.trim(),
        message: document.getElementById('message').value.trim()
      };

      if (!formData.name || !formData.email || !formData.subject || !formData.message) {
        showFormMessage('Please fill in all fields before sending your message.', 'error');
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        if (submitSpan) submitSpan.textContent = 'Sending...';
      }

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });

        const data = await res.json();

        if (!res.ok || !data.ok) {
          showFormMessage(
            data.error || 'Failed to send message. Please try again.',
            'error',
            data.gmailComposeUrl,
            data.mailtoUrl
          );
          return;
        }

        showFormMessage(
          data.message || 'Message ready for tionfaitui@gmail.com!',
          'success',
          data.gmailComposeUrl,
          data.mailtoUrl
        );
        contactForm.reset();
      } catch (err) {
        showFormMessage('Network error while sending message. Please try again.', 'error');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          if (submitSpan) submitSpan.textContent = originalLabel;
        }
      }
    });
  }

  function isSafeExternalUrl(url, allowedProtocols) {
    try {
      const parsed = new URL(url);
      return allowedProtocols.includes(parsed.protocol);
    } catch {
      return false;
    }
  }

  function showFormMessage(text, type, gmailComposeUrl, mailtoUrl) {
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
      existingMessage.remove();
    }

    const message = document.createElement('div');
    message.className = `form-message ${type}`;
    message.style.padding = '15px';
    message.style.marginTop = '20px';
    message.style.borderRadius = 'var(--border-radius-sm)';
    message.style.fontWeight = '600';
    message.style.textAlign = 'center';

    if (type === 'success') {
      message.style.backgroundColor = 'rgba(76, 175, 80, 0.18)';
      message.style.color = '#4CAF50';
      message.style.border = '1px solid #4CAF50';
    } else {
      message.style.backgroundColor = 'rgba(244, 67, 54, 0.18)';
      message.style.color = '#F44336';
      message.style.border = '1px solid #F44336';
    }

    const textEl = document.createElement('p');
    textEl.textContent = text;
    textEl.style.marginBottom = (gmailComposeUrl || mailtoUrl) ? '12px' : '0';
    textEl.style.color = 'inherit';
    textEl.style.fontSize = '0.95rem';
    message.appendChild(textEl);

    if (gmailComposeUrl || mailtoUrl) {
      const actionsWrap = document.createElement('div');
      actionsWrap.style.display = 'flex';
      actionsWrap.style.gap = '10px';
      actionsWrap.style.justifyContent = 'center';
      actionsWrap.style.flexWrap = 'wrap';

      if (gmailComposeUrl && isSafeExternalUrl(gmailComposeUrl, ['https:'])) {
        const gmailLink = document.createElement('a');
        gmailLink.href = gmailComposeUrl;
        gmailLink.target = '_blank';
        gmailLink.rel = 'noopener noreferrer';
        gmailLink.className = 'mini-btn primary';
        gmailLink.textContent = 'Send via Gmail';
        actionsWrap.appendChild(gmailLink);
      }

      if (mailtoUrl && isSafeExternalUrl(mailtoUrl, ['mailto:'])) {
        const mailLink = document.createElement('a');
        mailLink.href = mailtoUrl;
        mailLink.className = 'mini-btn';
        mailLink.textContent = 'Open Email App';
        actionsWrap.appendChild(mailLink);
      }

      message.appendChild(actionsWrap);
    }

    contactForm.appendChild(message);

    if (!gmailComposeUrl && !mailtoUrl) {
      setTimeout(() => {
        message.style.opacity = '0';
        message.style.transition = 'opacity 0.5s ease';
        setTimeout(() => {
          if (message.parentNode) {
            message.parentNode.removeChild(message);
          }
        }, 500);
      }, 6000);
    }
  }
}

// ==================== BACK TO TOP BUTTON ====================
function initBackToTop() {
  const backToTopButton = document.getElementById('backToTop');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTopButton.classList.add('visible');
    } else {
      backToTopButton.classList.remove('visible');
    }
  });
  
  backToTopButton.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// ==================== COUNTER ANIMATIONS ====================
function initCounterAnimations() {
  const counters = document.querySelectorAll('.stat-number');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.getAttribute('data-count'));
        animateCounter(counter, 0, target, 2000);
        observer.unobserve(counter);
      }
    });
  }, { threshold: 0.5 });
  
  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, start, end, duration) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const value = Math.floor(progress * (end - start) + start);
    element.textContent = value + (element.getAttribute('data-suffix') || '');
    
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

// ==================== FLOATING ELEMENTS ====================
function initFloatingElements() {
  // This function enhances the floating animation with random delays
  const floatElements = document.querySelectorAll('.float-element');
  
  floatElements.forEach((el, index) => {
    // Add random animation delay
    const delay = Math.random() * 2;
    el.style.animationDelay = `${delay}s`;
    
    // Make elements interactive
    el.addEventListener('mouseenter', () => {
      el.style.transform = 'scale(1.2)';
      el.style.transition = 'transform 0.3s ease';
    });
    
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'scale(1)';
    });
  });
}

// ==================== RIPPLE BUTTON EFFECT ====================
// Add ripple effect to buttons
document.addEventListener('click', function(e) {
  // Check if clicked element is a button with ripple-effect class
  if (e.target.closest('.ripple-effect')) {
    const button = e.target.closest('.ripple-effect');
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    // Remove existing ripples
    const existingRipples = button.querySelectorAll('.ripple');
    existingRipples.forEach(ripple => {
      ripple.remove();
    });
    
    button.appendChild(ripple);
    
    // Remove ripple after animation
    setTimeout(() => {
      ripple.remove();
    }, 600);
  }
});

// Add CSS for ripple effect
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  .ripple {
    position: absolute;
    border-radius: 50%;
    background-color: rgba(255, 255, 255, 0.7);
    transform: scale(0);
    animation: ripple-animation 0.6s linear;
  }
  
  @keyframes ripple-animation {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
`;
document.head.appendChild(rippleStyle);