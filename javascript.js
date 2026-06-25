// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  
  // ============================================
  // CURSOR EFFECTS
  // ============================================
  const cursorDot = document.createElement('div');
  const cursorRing = document.createElement('div');
  cursorDot.classList.add('cursor-dot');
  cursorRing.classList.add('cursor-ring');
  document.body.appendChild(cursorDot);
  document.body.appendChild(cursorRing);
  
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;
  let dotX = 0, dotY = 0;
  let trailArray = [];
  
  // Track mouse movement
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Create trail effect
    if (trailArray.length < 10) {
      const trail = document.createElement('div');
      trail.classList.add('cursor-trail');
      trail.style.left = `${mouseX - 3}px`;
      trail.style.top = `${mouseY - 3}px`;
      document.body.appendChild(trail);
      trailArray.push(trail);
      
      setTimeout(() => {
        if (trail && trail.parentNode) {
          trail.style.opacity = '0';
          setTimeout(() => {
            if (trail && trail.parentNode) {
              trail.parentNode.removeChild(trail);
              trailArray.shift();
            }
          }, 300);
        }
      }, 500);
    }
  });
  
  // Interactive elements
  const interactiveElements = document.querySelectorAll('a, button, .card, .btn');
  
  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorRing.classList.add('active');
    });
    
    el.addEventListener('mouseleave', () => {
      cursorRing.classList.remove('active');
    });
  });
  
  // Animate cursor
  function animateCursor() {
    // Smooth movement for ring
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    
    // Direct movement for dot
    dotX = mouseX;
    dotY = mouseY;
    
    // Apply positions
    cursorRing.style.left = `${ringX - 20}px`;
    cursorRing.style.top = `${ringY - 20}px`;
    
    cursorDot.style.left = `${dotX - 4}px`;
    cursorDot.style.top = `${dotY - 4}px`;
    
    requestAnimationFrame(animateCursor);
  }
  
  animateCursor();
  
  // ============================================
  // PARTICLE BACKGROUND
  // ============================================
  const canvas = document.createElement('canvas');
  canvas.classList.add('particles-canvas');
  document.body.prepend(canvas);
  
  const ctx = canvas.getContext('2d');
  let particles = [];
  
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  
  // Particle class
  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = Math.random() * 0.5 - 0.25;
      this.speedY = Math.random() * 0.5 - 0.25;
      this.color = `rgba(${Math.floor(Math.random() * 100 + 155)}, ${Math.floor(Math.random() * 100 + 155)}, 255, ${Math.random() * 0.5 + 0.2})`;
    }
    
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      
      if (this.x > canvas.width) this.x = 0;
      if (this.x < 0) this.x = canvas.width;
      if (this.y > canvas.height) this.y = 0;
      if (this.y < 0) this.y = canvas.height;
    }
    
    draw() {
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  
  // Initialize particles
  function initParticles() {
    particles = [];
    const particleCount = Math.floor((canvas.width * canvas.height) / 15000);
    
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }
  }
  
  // Connect particles with lines
  function connectParticles() {
    const maxDistance = 100;
    
    for (let a = 0; a < particles.length; a++) {
      for (let b = a; b < particles.length; b++) {
        const dx = particles[a].x - particles[b].x;
        const dy = particles[a].y - particles[b].y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < maxDistance) {
          const opacity = 1 - (distance / maxDistance);
          ctx.strokeStyle = `rgba(163, 213, 255, ${opacity * 0.1})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
    }
  }
  
  // Animation loop
  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
    }
    
    connectParticles();
    requestAnimationFrame(animateParticles);
  }
  
  initParticles();
  animateParticles();
  
  // ============================================
  // SCROLL ANIMATIONS
  // ============================================
  const fadeElements = document.querySelectorAll('.fade-in');
  
  function checkScroll() {
    fadeElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      const isVisible = (rect.top <= window.innerHeight * 0.85);
      
      if (isVisible) {
        el.classList.add('visible');
      }
    });
  }
  
  window.addEventListener('scroll', checkScroll);
  window.addEventListener('resize', checkScroll);
  checkScroll(); // Initial check
  
// ============================================
  // SEARCH FUNCTIONALITY
  // ============================================
  const searchInput = document.querySelector('.search-input');
  const searchBtn = document.querySelector('.search-btn');
  
  if (searchInput && searchBtn) {
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        performSearch();
      }
    });
    
    function performSearch() {
      const query = searchInput.value.trim();
      if (query) {
        // Simple search functionality
        const searchableElements = document.querySelectorAll('h1, h2, h3, h4, p:not(.copyright):not(.org-fullname)');
        let found = false;
        
        searchableElements.forEach(element => {
          if (element.textContent.toLowerCase().includes(query.toLowerCase())) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // Highlight effect
            const originalColor = element.style.color;
            const originalBG = element.style.backgroundColor;
            element.style.backgroundColor = 'rgba(255, 186, 8, 0.3)';
            element.style.color = '#ffba08';
            element.style.transition = 'all 0.3s ease';
            element.style.padding = '10px';
            element.style.borderRadius = '5px';
            
            setTimeout(() => {
              element.style.backgroundColor = originalBG;
              element.style.color = originalColor;
              element.style.padding = '';
              element.style.borderRadius = '';
            }, 3000);
            
            found = true;
            return;
          }
        });
        
        if (!found) {
          // Create a notification
          const notification = document.createElement('div');
          notification.textContent = `No results found for "${query}". Try different keywords.`;
          notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: rgba(255, 186, 8, 0.9);
            color: #0a0e17;
            padding: 15px 20px;
            border-radius: 8px;
            z-index: 10000;
            animation: slideIn 0.3s ease;
            max-width: 300px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
          `;
          
          document.body.appendChild(notification);
          
          setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
              if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
              }
            }, 300);
          }, 3000);
        }
      } else {
        // If search is empty, focus on the input
        searchInput.focus();
      }
    }
    
    // Add animations for notification
    const notificationStyle = document.createElement('style');
    notificationStyle.textContent = `
      @keyframes slideIn {
        from {
          transform: translateX(100%);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
      @keyframes slideOut {
        from {
          transform: translateX(0);
          opacity: 1;
        }
        to {
          transform: translateX(100%);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(notificationStyle);
  }

  // ============================================
  // LOADING ANIMATION
  // ============================================
  const loadingScreen = document.createElement('div');
  loadingScreen.classList.add('loading-screen');
  loadingScreen.innerHTML = '<div class="loader"></div>';
  document.body.appendChild(loadingScreen);
  
  // Hide loading screen after page loads
  window.addEventListener('load', () => {
    setTimeout(() => {
      loadingScreen.classList.add('hidden');
      setTimeout(() => {
        if (loadingScreen.parentNode) {
          loadingScreen.parentNode.removeChild(loadingScreen);
        }
      }, 800);
    }, 1000);
  });
  
  // ============================================
  // INTERACTIVE CARD EFFECTS
  // ============================================
  const cards = document.querySelectorAll('.card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateY = (x - centerX) / 25;
      const rotateX = (centerY - y) / 25;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
  });
  
  // ============================================
  // NAVIGATION ACTIVE LINK
  // ============================================
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');
  
  function setActiveNavLink() {
    let scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }
  
  window.addEventListener('scroll', setActiveNavLink);
  
// Add this to your script.js for interactive navigation
document.addEventListener('DOMContentLoaded', function() {
  const navBar = document.querySelector('.nav-bar');
  const navLinks = document.querySelectorAll('.nav-link');
  
  // Scroll effect
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Add scrolled class when scrolling down
    if (currentScroll > 100) {
      navBar.classList.add('scrolled');
    } else {
      navBar.classList.remove('scrolled');
    }
    
    // Hide/show on scroll direction
    if (currentScroll > lastScroll && currentScroll > 100) {
      navBar.classList.add('scroll-down');
      navBar.classList.remove('scroll-up');
    } else {
      navBar.classList.add('scroll-up');
      navBar.classList.remove('scroll-down');
    }
    
    lastScroll = currentScroll;
  });
  
  // Active link highlighting
  function setActiveLink() {
    const sections = document.querySelectorAll('section[id], header[id]');
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      
      if (window.scrollY >= sectionTop - 100) {
        current = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }
  
  window.addEventListener('scroll', setActiveLink);
  
  // Mobile menu toggle (if using mobile menu)
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinksContainer = document.querySelector('.nav-links');
  
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      navLinksContainer.classList.toggle('active');
      menuToggle.textContent = navLinksContainer.classList.contains('active') ? '✕' : '☰';
    });
    
    // Close menu when clicking a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
          navLinksContainer.classList.remove('active');
          menuToggle.textContent = '☰';
        }
      });
    });
  }
  
  // Smooth scroll for anchor links
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });
  });
});
  
  // ============================================
  // BUTTON CLICK EFFECTS
  // ============================================
  const buttons = document.querySelectorAll('.btn');
  
  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      // Create ripple effect
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.7);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        width: ${size}px;
        height: ${size}px;
        top: ${y}px;
        left: ${x}px;
        pointer-events: none;
      `;
      
      this.appendChild(ripple);
      
      // Remove ripple after animation
      setTimeout(() => {
        if (ripple.parentNode) {
          ripple.parentNode.removeChild(ripple);
        }
      }, 600);
    });
  });
  
  // Add ripple animation to CSS
  const style = document.createElement('style');
  style.textContent = `
    @keyframes ripple-animation {
      to {
        transform: scale(4);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
});