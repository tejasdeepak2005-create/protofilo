/* Main Script | Dark Professional Portfolio */

import './style.css'

// Import assets so Vite resolves their hashes correctly
import profileImg from './assets/profile.jpeg'
import dashboardImg from './assets/project_dashboard.png'
import creativeImg from './assets/project_creative.png'
import sentimentImg from './assets/project_sentiment.png'

// Project Case Study Mock Data for Tejas Bhosale
const projectCaseStudies = {
  cookies: {
    title: 'Hidden Cookies Detector',
    category: 'Web Security / Backend',
    img: creativeImg,
    tags: ['Node.js', 'Express.js', 'MongoDB', 'Puppeteer', 'JavaScript'],
    challenge: 'Modern websites hide tracking scripts and third-party cookies that gather user information without clear consent. I wanted to build a scanner that dynamically executes a page in a sandbox, tracks cookie installations, and categorizes their privacy risk.',
    solution: 'I created a Node.js backend using Puppeteer to launch automated headless browser sessions. The app loads target URLs, intercepts network responses, inspects document.cookie arrays, and saves results in a MongoDB backend. The system categorizes cookies based on known tracking lists.',
    results: 'The detector accurately extracts first-party and third-party cookies, flag risk classifications, saves scan history logs for logged-in users, and provides exportable privacy hazard reports.',
    demoUrl: 'https://github.com/tejmil',
    codeUrl: 'https://github.com/tejmil'
  },
  sentiment: {
    title: 'AI Sentiment Analyzer',
    category: 'Machine Learning / NLP',
    img: sentimentImg,
    tags: ['Python', 'Scikit-learn', 'Pandas', 'NLTK'],
    challenge: 'Processing raw user feedback text mathematically is difficult. The challenge was building an end-to-end Python pipeline that preprocesses raw texts (tokenization, stop-words removal) and accurately classifies them into sentiment ratings.',
    solution: 'I built a Natural Language Processing script using Python\'s Pandas and NLTK for text preprocessing. I vectorized the text using TF-IDF and trained a Naive Bayes classifier in Scikit-learn. I also implemented statistical evaluations to visualize model accuracies.',
    results: 'The classifier achieves strong validation accuracy on text reviews, automatically outputting probability tables and graphical representations of positive/negative emotional trends.',
    demoUrl: 'https://github.com/tejmil',
    codeUrl: 'https://github.com/tejmil'
  },
  ola: {
    title: 'OLA Rides Dashboard',
    category: 'Data Analytics / BI',
    img: dashboardImg,
    tags: ['Power BI', 'SQL', 'Microsoft Excel', 'Data Viz'],
    challenge: 'Ride-sharing companies generate vast logs of transaction data containing bookings, cancellations, driver ratings, and route details. The challenge was cleaning this dataset and creating digestible KPI metrics to help managers optimize ride completions and revenue.',
    solution: 'I cleaned a month-long booking dataset in Excel and structured relational tables in SQL. I imported the data into Power BI, designed star schema relationships, and engineered interactive visualizations focusing on cancellation reasons, ride status, and overall revenue segments.',
    results: 'The dashboard gives immediate, filtered insights into ride cancellation peaks, customer ratings distribution, and overall revenue trends, significantly speeding up decision-making for ride patterns.',
    demoUrl: 'https://github.com/tejmil',
    codeUrl: 'https://github.com/tejmil'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // Bind Image Assets
  document.getElementById('avatarImage').src = profileImg;
  document.getElementById('projectDashboardImg').src = dashboardImg;
  document.getElementById('projectCreativeImg').src = creativeImg;
  document.getElementById('projectSentimentImg').src = sentimentImg;

  // 1. Mouse Tracker Glow Effect (Page & Card Spotlight)
  window.addEventListener('mousemove', (e) => {
    // Update global CSS variables for radial background glow
    document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
    document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
  });

  // Track cursor spotlight inside individual cards
  const glassCards = document.querySelectorAll('.glass-card');
  glassCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--card-mouse-x', `${x}px`);
      card.style.setProperty('--card-mouse-y', `${y}px`);
    });
  });

  // 2. Navigation Styling & Scroll Progress on Scroll
  const header = document.getElementById('header');
  const scrollProgress = document.getElementById('scrollProgress');

  window.addEventListener('scroll', () => {
    // Header Glass State
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll Progress bar percentage
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
    scrollProgress.style.width = `${scrolled}%`;
  });

  // 3. Mobile Navigation Menu Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  const toggleMobileMenu = () => {
    mobileToggle.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
  };

  mobileToggle.addEventListener('click', toggleMobileMenu);

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (mobileMenu.classList.contains('active')) {
        toggleMobileMenu();
      }
    });
  });

  // 4. Scroll-Spy (Highlight active nav link)
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  const scrollSpyObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, {
    root: null,
    rootMargin: '-30% 0px -60% 0px' // Focus on viewport center
  });

  sections.forEach((section) => scrollSpyObserver.observe(section));

  // 5. Skills Tab Switching
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tabId = btn.getAttribute('data-tab');

      tabBtns.forEach((b) => b.classList.remove('active'));
      tabPanes.forEach((p) => p.classList.remove('active'));

      btn.classList.add('active');
      document.getElementById(tabId).classList.add('active');
    });
  });

  // 6. Project Card Filter Logic
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const projectsGrid = document.getElementById('projectsGrid');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      // Update active button state
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      // Animate project grid fade-out
      projectsGrid.style.opacity = '0.3';
      projectsGrid.style.transition = 'opacity 0.2s ease';

      setTimeout(() => {
        projectCards.forEach((card) => {
          const category = card.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            card.style.display = 'block';
          } else {
            card.style.display = 'none';
          }
        });

        // Fade project grid back in
        projectsGrid.style.opacity = '1';
      }, 200);
    });
  });

  // 7. Timeline Scroll Reveal Animations
  const revealElements = document.querySelectorAll('.scroll-reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  }, {
    root: null,
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach((el) => revealObserver.observe(el));

  // 8. Project Case Studies Modal Popup
  const modal = document.getElementById('projectModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalBackdrop = document.getElementById('modalBackdrop');
  
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalCategory = document.getElementById('modalCategory');
  const modalTags = document.getElementById('modalTags');
  const modalChallenge = document.getElementById('modalChallenge');
  const modalSolution = document.getElementById('modalSolution');
  const modalResults = document.getElementById('modalResults');
  const modalDemoLink = document.getElementById('modalDemoLink');
  const modalCodeLink = document.getElementById('modalCodeLink');

  const openModal = (projectKey) => {
    const data = projectCaseStudies[projectKey];
    if (!data) return;

    // Fill Modal Data
    modalImg.src = data.img;
    modalImg.alt = `${data.title} Case Study Preview`;
    modalTitle.textContent = data.title;
    modalCategory.textContent = data.category;
    modalChallenge.textContent = data.challenge;
    modalSolution.textContent = data.solution;
    modalResults.textContent = data.results;
    modalDemoLink.href = data.demoUrl;
    modalCodeLink.href = data.codeUrl;

    // Tags
    modalTags.innerHTML = '';
    data.tags.forEach((tag) => {
      const tagSpan = document.createElement('span');
      tagSpan.textContent = tag;
      modalTags.appendChild(tagSpan);
    });

    // Show Modal
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  projectCards.forEach((card) => {
    card.addEventListener('click', () => {
      const projectKey = card.getAttribute('data-project');
      openModal(projectKey);
    });
  });

  modalCloseBtn.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);

  // Esc key to close modal
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

  // 9. Premium Floating Label Contact Form with Success Feedback
  const contactForm = document.getElementById('contactForm');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const formSuccessOverlay = document.getElementById('formSuccessOverlay');
  const resetFormBtn = document.getElementById('resetFormBtn');

  // Input event to clear error states when user types
  const inputs = [nameInput, emailInput, messageInput];
  inputs.forEach((input) => {
    input.addEventListener('input', () => {
      const group = input.closest('.form-group');
      if (group) {
        group.classList.remove('has-error');
      }
    });
  });

  // Validation function
  const validateForm = () => {
    let isValid = true;

    // Validate Name
    if (!nameInput.value.trim()) {
      nameInput.closest('.form-group').classList.add('has-error');
      isValid = false;
    }

    // Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
      emailInput.closest('.form-group').classList.add('has-error');
      isValid = false;
    }

    // Validate Message
    if (!messageInput.value.trim()) {
      messageInput.closest('.form-group').classList.add('has-error');
      isValid = false;
    }

    return isValid;
  };

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Form submission animation states
    contactForm.classList.add('submitting');

    const actionUrl = contactForm.getAttribute('action');
    if (!actionUrl || actionUrl.includes('YOUR_FORM_ID')) {
      // Fallback mock submission for local testing if no Formspree ID is set yet
      setTimeout(() => {
        contactForm.classList.remove('submitting');
        formSuccessOverlay.classList.add('active');
      }, 1500);
      return;
    }

    // Real Formspree submission using Fetch API
    const formData = new FormData(contactForm);
    fetch(actionUrl, {
      method: 'POST',
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    })
    .then(response => {
      contactForm.classList.remove('submitting');
      if (response.ok) {
        formSuccessOverlay.classList.add('active');
      } else {
        alert('Oops! There was a problem submitting your form. Please verify your Formspree ID in index.html.');
      }
    })
    .catch(error => {
      contactForm.classList.remove('submitting');
      alert('Unable to send message. Please check your network connection.');
    });
  });

  // Reset form success state
  resetFormBtn.addEventListener('click', () => {
    contactForm.reset();
    formSuccessOverlay.classList.remove('active');
    // Clear error tags if any remain
    inputs.forEach((input) => {
      const group = input.closest('.form-group');
      if (group) {
        group.classList.remove('has-error');
      }
    });
  });
});
