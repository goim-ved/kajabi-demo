/* script.js — Premium Interactivity & Forms Logic Layer */

document.addEventListener('DOMContentLoaded', () => {

  /* -----------------------------------------
     1. GLASSMORPHIC VIEW SWITCHER CONTROLLER
     ----------------------------------------- */
  const body = document.body;
  const viewToggle = document.getElementById('viewToggle');
  const toggleButtons = document.querySelectorAll('.toggle-btn');
  const showcasePanel = document.getElementById('showcase-panel');
  const demoPanel = document.getElementById('demo-panel');
  const heroDemoToggle = document.getElementById('heroDemoToggle');
  const headerCta = document.getElementById('headerCta');

  function switchView(view) {
    if (view === 'demo') {
      body.classList.remove('showcase-mode');
      body.classList.add('demo-mode');
      showcasePanel.classList.remove('active');
      demoPanel.classList.add('active');
      
      // Update toggle buttons active class
      toggleButtons.forEach(btn => {
        if (btn.getAttribute('data-view') === 'demo') {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      });
      
      // Update header cta behavior in demo mode
      if (headerCta) {
        headerCta.setAttribute('href', '#demo-contact');
        headerCta.textContent = 'Join Us';
      }
    } else {
      body.classList.remove('demo-mode');
      body.classList.add('showcase-mode');
      demoPanel.classList.remove('active');
      showcasePanel.classList.add('active');
      
      // Update toggle buttons active class
      toggleButtons.forEach(btn => {
        if (btn.getAttribute('data-view') === 'showcase') {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      });
      
      // Reset header cta in showcase mode
      if (headerCta) {
        headerCta.setAttribute('href', '#contactForm');
        headerCta.textContent = 'Get Started';
      }
    }
    // Smoothly scroll back to top of the page on layout switch
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Bind Switcher pill buttons click
  if (viewToggle) {
    viewToggle.addEventListener('click', (e) => {
      const clickedBtn = e.target.closest('.toggle-btn');
      if (!clickedBtn) return;
      const targetView = clickedBtn.getAttribute('data-view');
      switchView(targetView);
    });
  }

  // Bind Hero "Explore Live Demo" link
  if (heroDemoToggle) {
    heroDemoToggle.addEventListener('click', () => {
      switchView('demo');
    });
  }

  // Bind header cta trigger to scroll to correct contact form
  if (headerCta) {
    headerCta.addEventListener('click', (e) => {
      if (body.classList.contains('showcase-mode')) {
        e.preventDefault();
        // Showcase doesn't have a contact form of its own, so we trigger the global modal!
        openModal('Kajabi Custom Website Design');
      }
    });
  }


  /* -----------------------------------------
     2. CIRCULAR TESTIMONIAL SLIDER ENGINGE
     ----------------------------------------- */
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('#sliderDots .dot');
  const sliderContainer = document.querySelector('.testimonial-slider-container');
  let currentSlide = 0;
  const totalSlides = slides.length;
  let autoSlideInterval;

  function goToSlide(index) {
    if (totalSlides === 0) return;
    
    // Remove active classes
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Set target slide & dot active
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    
    currentSlide = index;
  }

  function nextSlide() {
    goToSlide((currentSlide + 1) % totalSlides);
  }

  function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 6000);
  }

  function stopAutoSlide() {
    clearInterval(autoSlideInterval);
  }

  // Wire dot clicks
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      goToSlide(index);
      stopAutoSlide();
      startAutoSlide(); // Reset timer
    });
  });

  // Pause sliding on mouse enter, resume on mouse leave
  if (sliderContainer) {
    sliderContainer.addEventListener('mouseenter', stopAutoSlide);
    sliderContainer.addEventListener('mouseleave', startAutoSlide);
  }

  // Start sliding loop
  startAutoSlide();


  /* -----------------------------------------
     3. DYNAMIC EVENT SIGNUP MODALS
     ----------------------------------------- */
  const eventModal = document.getElementById('eventModal');
  const modalEventTitle = document.getElementById('modalEventTitle');
  const modalClose = document.getElementById('modalClose');
  const registrationForm = document.getElementById('registrationForm');

  function openModal(eventName) {
    if (!eventModal) return;
    modalEventTitle.textContent = eventName;
    eventModal.classList.add('active');
    body.style.overflow = 'hidden'; // Stop background scrolling
  }

  function closeModal() {
    if (!eventModal) return;
    eventModal.classList.remove('active');
    body.style.overflow = ''; // Restore scrolling
    if (registrationForm) registrationForm.reset();
  }

  // Hook Register buttons
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.open-event-modal-trigger');
    const contactTrigger = e.target.closest('.open-contact-trigger');
    
    if (trigger) {
      const eventName = trigger.getAttribute('data-event');
      openModal(eventName);
    } else if (contactTrigger) {
      e.preventDefault();
      openModal('Kajabi Custom Design & Development');
    }
  });

  // Modal dismiss clicks
  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (eventModal) {
    eventModal.addEventListener('click', (e) => {
      if (e.target === eventModal) {
        closeModal();
      }
    });
  }

  // Modal Escape key dismiss
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && eventModal && eventModal.classList.contains('active')) {
      closeModal();
    }
  });


  /* -----------------------------------------
     4. REGEX FORM VALIDATIONS & TOAST NOTIFICATION
     ----------------------------------------- */
  const notificationToast = document.getElementById('notificationToast');
  const toastMessage = notificationToast ? notificationToast.querySelector('.toast-message') : null;

  function showToast(message) {
    if (!notificationToast || !toastMessage) return;
    toastMessage.textContent = message;
    notificationToast.classList.add('active');
    
    // Auto dismiss after 4 seconds
    setTimeout(() => {
      notificationToast.classList.remove('active');
    }, 4000);
  }

  function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  function applyShake(element) {
    element.style.borderColor = 'hsl(0, 75%, 60%)';
    element.style.boxShadow = '0 0 0 3px rgba(255, 95, 86, 0.2)';
    element.classList.add('invalid-shake');
    
    setTimeout(() => {
      element.classList.remove('invalid-shake');
    }, 500);
  }

  function resetFieldStyle(element) {
    element.style.borderColor = '';
    element.style.boxShadow = '';
  }

  // Dynamic input observers to clear error state on keypress
  document.addEventListener('input', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
      resetFieldStyle(e.target);
    }
  });

  // Form Submissions
  const forms = [
    { id: 'registrationForm', successMsg: 'Event Registration Successful! Check your inbox.' },
    { id: 'newsletterForm', successMsg: 'Thank you! You have successfully joined our email list.' },
    { id: 'contactForm', successMsg: 'Message Sent! We will contact you within 24 hours.' },
    { id: 'footerEmailForm', successMsg: 'Success! You are now subscribed to the newsletter.' }
  ];

  forms.forEach(formObj => {
    const formEl = document.getElementById(formObj.id);
    if (!formEl) return;
    
    formEl.addEventListener('submit', (e) => {
      e.preventDefault();
      
      let isValid = true;
      const nameInput = formEl.querySelector('input[type="text"]');
      const emailInput = formEl.querySelector('input[type="email"]');
      const messageInput = formEl.querySelector('textarea');
      
      // Name validation if present
      if (nameInput) {
        if (nameInput.value.trim().length < 2) {
          applyShake(nameInput);
          isValid = false;
        } else {
          resetFieldStyle(nameInput);
        }
      }
      
      // Email validation
      if (emailInput) {
        if (!validateEmail(emailInput.value.trim())) {
          applyShake(emailInput);
          isValid = false;
        } else {
          resetFieldStyle(emailInput);
        }
      }
      
      // Message validation if present
      if (messageInput) {
        if (messageInput.value.trim().length < 5) {
          applyShake(messageInput);
          isValid = false;
        } else {
          resetFieldStyle(messageInput);
        }
      }
      
      if (!isValid) return;
      
      // Handle Success
      closeModal();
      formEl.reset();
      showToast(formObj.successMsg);
    });
  });

  /* CSS keyframe injection for field errors shake shake */
  const styleSheet = document.createElement("style");
  styleSheet.innerText = `
    @keyframes invalidShake {
      0%, 100% { transform: translateX(0); }
      20%, 60% { transform: translateX(-6px); }
      40%, 80% { transform: translateX(6px); }
    }
    .invalid-shake {
      animation: invalidShake 0.4s ease-in-out;
    }
  `;
  document.head.appendChild(styleSheet);

});
