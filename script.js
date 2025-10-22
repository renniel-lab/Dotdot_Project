document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Toggle
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  const header = document.querySelector('.site-header');
  
  if (toggle && nav && header) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('active');
      const isOpen = nav.classList.contains('active');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.innerHTML = isOpen ? '✕' : '☰';
      
      // Prevent body scroll when menu is open on mobile
      if (isOpen) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    });
  }

  // Smooth Scroll for Navigation Links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const headerHeight = document.querySelector('.site-header').offsetHeight;
        const targetPosition = target.offsetTop - headerHeight - 20;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });

        // Close mobile menu if open
        if (nav && nav.classList.contains('active')) {
          nav.classList.remove('active');
          toggle.setAttribute('aria-expanded', 'false');
          toggle.innerHTML = '☰';
          document.body.style.overflow = '';
        }
      }
    });
  });

  // Active Navigation Link Based on Scroll Position
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        // Remove active class from all links
        navLinks.forEach(link => {
          link.classList.remove('active');
        });
        
        // Add active class to current link
        const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
        if (activeLink) {
          activeLink.classList.add('active');
        }
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    observer.observe(section);
  });

  // Modal Functionality
  const modal = document.getElementById('projectModal');
  const closeModal = document.querySelector('.close-modal');
  
  if (modal && closeModal) {
    // Close modal when clicking X
    closeModal.addEventListener('click', () => {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // Project Gallery Functionality
  function initializeProjectGalleries() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
      const gallery = card.querySelector('.project-gallery');
      if (!gallery) return;
      
      const mainImage = gallery.querySelector('.gallery-main img');
      const thumbnails = gallery.querySelectorAll('.thumbnail');
      
      let currentIndex = 0;
      
      // Thumbnail click events
      thumbnails.forEach((thumb, index) => {
        thumb.addEventListener('click', (e) => {
          e.stopPropagation();
          setActiveImage(index);
        });
        
        // Add keyboard support for thumbnails
        thumb.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setActiveImage(index);
          }
        });
      });
      
      // Main image click for fullscreen
      mainImage.addEventListener('click', () => {
        openFullscreenGallery(thumbnails, currentIndex);
      });
      
      // Add keyboard support for main image
      mainImage.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openFullscreenGallery(thumbnails, currentIndex);
        }
      });
      
      function setActiveImage(index) {
        currentIndex = index;
        const newSrc = thumbnails[index].getAttribute('data-image');
        const newAlt = thumbnails[index].getAttribute('alt');
        
        // Update main image
        mainImage.src = newSrc;
        mainImage.alt = newAlt;
        
        // Update thumbnails
        thumbnails.forEach((thumb, i) => {
          thumb.classList.toggle('active', i === index);
          thumb.setAttribute('tabindex', i === index ? '0' : '-1');
        });
      }
      
      // Make thumbnails focusable
      thumbnails.forEach(thumb => {
        thumb.setAttribute('tabindex', '0');
      });
      
      // Initialize
      setActiveImage(0);
    });
  }

  // Fullscreen Gallery Functionality
  function openFullscreenGallery(thumbnails, startIndex) {
    const galleryModal = document.getElementById('galleryModal');
    const modalImg = galleryModal.querySelector('.gallery-modal-img');
    const closeBtn = galleryModal.querySelector('.gallery-modal-close');
    const prevBtn = galleryModal.querySelector('.gallery-modal-nav.prev');
    const nextBtn = galleryModal.querySelector('.gallery-modal-nav.next');
    const counter = galleryModal.querySelector('.gallery-counter');
    
    let currentIndex = startIndex;
    
    function showImage(index) {
      const imageSrc = thumbnails[index].getAttribute('data-image');
      const imageAlt = thumbnails[index].getAttribute('alt');
      
      modalImg.src = imageSrc;
      modalImg.alt = imageAlt;
      counter.textContent = `${index + 1} / ${thumbnails.length}`;
      currentIndex = index;
      
      // Update button states
      prevBtn.style.display = thumbnails.length > 1 ? 'flex' : 'none';
      nextBtn.style.display = thumbnails.length > 1 ? 'flex' : 'none';
      counter.style.display = thumbnails.length > 1 ? 'block' : 'none';
    }
    
    function navigate(direction) {
      let newIndex = currentIndex + direction;
      if (newIndex < 0) newIndex = thumbnails.length - 1;
      if (newIndex >= thumbnails.length) newIndex = 0;
      showImage(newIndex);
    }
    
    // Event listeners
    function closeGallery() {
      galleryModal.classList.remove('active');
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeydown);
    }
    
    closeBtn.addEventListener('click', closeGallery);
    
    prevBtn.addEventListener('click', () => navigate(-1));
    nextBtn.addEventListener('click', () => navigate(1));
    
    galleryModal.addEventListener('click', (e) => {
      if (e.target === galleryModal) {
        closeGallery();
      }
    });
    
    function handleKeydown(e) {
      if (!galleryModal.classList.contains('active')) {
        document.removeEventListener('keydown', handleKeydown);
        return;
      }
      
      switch(e.key) {
        case 'Escape':
          closeGallery();
          break;
        case 'ArrowLeft':
          navigate(-1);
          break;
        case 'ArrowRight':
          navigate(1);
          break;
      }
    }
    
    document.addEventListener('keydown', handleKeydown);
    
    // Swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    galleryModal.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    });
    
    galleryModal.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    });
    
    function handleSwipe() {
      const swipeThreshold = 50;
      const diff = touchStartX - touchEndX;
      
      if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
          navigate(1); // Swipe left - next
        } else {
          navigate(-1); // Swipe right - previous
        }
      }
    }
    
    // Show the modal and initial image
    galleryModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    showImage(startIndex);
    
    // Focus management for accessibility
    closeBtn.focus();
  }

  // Initialize galleries
  initializeProjectGalleries();

  // Resume Preview Modal
  const resumePreview = document.getElementById('resumePreview');
  const resumeDownload = document.getElementById('resumeDownload');
  
  if (resumePreview) {
    resumePreview.addEventListener('click', openResumeModal);
    resumePreview.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openResumeModal();
      }
    });
  }
  
  function openResumeModal() {
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.textContent = 'Resume Preview';
    modalBody.innerHTML = `
      <div style="text-align: center; margin-bottom: 20px;">
        <p>Click the button below to download my resume.</p>
        <a href="assets/resume.jfif" download class="btn btn-primary">Download Resume</a>
      </div>
      <div style="background: #020418; border-radius: 12px; overflow: hidden;">
        <img src="assets/resume.jfif" alt="Resume" style="width: 100%; height: auto; display: block;">
      </div>
    `;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  // Contact Form Validation
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      
      // Reset status
      formStatus.textContent = '';
      formStatus.className = 'form-status';
      
      // Validation
      if (!name || !email || !message) {
        formStatus.textContent = 'Please fill in all fields.';
        formStatus.style.color = '#ff6b6b';
        return;
      }
      
      if (!/^\S+@\S+\.\S+$/.test(email)) {
        formStatus.textContent = 'Please enter a valid email address.';
        formStatus.style.color = '#ff6b6b';
        return;
      }
      
      // Simulate form submission
      formStatus.textContent = 'Sending message...';
      formStatus.style.color = 'var(--muted)';
      
      setTimeout(() => {
        formStatus.textContent = 'Message sent successfully! I\'ll get back to you soon.';
        formStatus.style.color = '#51cf66';
        contactForm.reset();
        
        setTimeout(() => {
          formStatus.textContent = '';
        }, 5000);
      }, 2000);
    });
  }

  // Like Button Functionality
  const likeButtons = document.querySelectorAll('.like-btn');
  const storageKey = 'portfolio_lab_likes';
  let likes = JSON.parse(localStorage.getItem(storageKey)) || {};
  
  // Initialize like buttons
  likeButtons.forEach(btn => {
    const labId = btn.getAttribute('data-lab');
    
    // Set initial state
    if (!likes[labId]) {
      likes[labId] = { count: 0, liked: false };
    }
    
    updateLikeButton(btn, labId);
    
    // Add click event
    btn.addEventListener('click', () => {
      const labId = btn.getAttribute('data-lab');
      const labData = likes[labId];
      
      if (labData.liked) {
        // Unlike
        labData.liked = false;
        labData.count = Math.max(0, labData.count - 1);
      } else {
        // Like
        labData.liked = true;
        labData.count += 1;
      }
      
      likes[labId] = labData;
      localStorage.setItem(storageKey, JSON.stringify(likes));
      updateLikeButton(btn, labId);
    });
    
    // Add keyboard support
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        btn.click();
      }
    });
  });
  
  function updateLikeButton(btn, labId) {
    const labData = likes[labId];
    const countEl = btn.querySelector('.count');
    
    countEl.textContent = labData.count;
    btn.setAttribute('aria-pressed', labData.liked);
    
    if (labData.liked) {
      btn.style.background = 'linear-gradient(135deg, var(--accent), #ff6b6b)';
      btn.style.borderColor = 'var(--accent)';
    } else {
      btn.style.background = 'rgba(0, 0, 0, 0.7)';
      btn.style.borderColor = 'rgba(255, 255, 255, 0.2)';
    }
  }

  // Portrait Click to Zoom
  const portrait = document.querySelector('.portrait');
  if (portrait) {
    portrait.style.cursor = 'zoom-in';
    portrait.addEventListener('click', () => {
      const modalTitle = document.getElementById('modalTitle');
      const modalBody = document.getElementById('modalBody');
      
      modalTitle.textContent = 'Portrait';
      modalBody.innerHTML = `
        <div style="text-align: center;">
          <img src="${portrait.src}" alt="Portrait of Renniel Dotdot" style="max-width: 100%; height: auto; border-radius: 12px;">
        </div>
      `;
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  }

  // Lab Screenshot Click to Zoom
  document.querySelectorAll('.lab-media img').forEach(img => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => {
      const modalTitle = document.getElementById('modalTitle');
      const modalBody = document.getElementById('modalBody');
      const labTitle = img.closest('.lab').querySelector('h4').textContent;
      
      modalTitle.textContent = labTitle;
      modalBody.innerHTML = `
        <div style="text-align: center;">
          <img src="${img.src}" alt="${img.alt}" style="max-width: 100%; height: auto; border-radius: 12px;">
        </div>
      `;
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  // Close mobile menu when clicking on a link
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (nav && nav.classList.contains('active')) {
        nav.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.innerHTML = '☰';
        document.body.style.overflow = '';
      }
    });
  });

  // Close mobile menu when window is resized to desktop size
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && nav && nav.classList.contains('active')) {
      nav.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.innerHTML = '☰';
      document.body.style.overflow = '';
    }
  });

  // Add some sample likes for demonstration
  function initializeSampleLikes() {
    const sampleLikes = {
      'lab1': { count: 12, liked: true },
      'lab2': { count: 8, liked: false },
      'lab3': { count: 15, liked: true },
      'lab4': { count: 6, liked: false },
      'lab5': { count: 20, liked: true }
    };
    
    if (!localStorage.getItem(storageKey)) {
      likes = sampleLikes;
      localStorage.setItem(storageKey, JSON.stringify(sampleLikes));
      
      // Update all buttons
      likeButtons.forEach(btn => {
        const labId = btn.getAttribute('data-lab');
        updateLikeButton(btn, labId);
      });
    }
  }
  
  // Uncomment the line below to enable sample likes on first load
  // initializeSampleLikes();
});