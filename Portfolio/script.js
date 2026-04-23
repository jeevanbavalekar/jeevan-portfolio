// EmailJS Configuration
const EMAIL_SERVICE_ID = 'service_1wkjvhx';
const EMAIL_TEMPLATE_ID = 'template_cjnvxfg';
const EMAILJS_PUBLIC_KEY = '2pqURnwvHDAqIOZYS';
const RECIPIENT_EMAIL = 'jeevanbawlekar@gmail.com';

console.log('=== Script.js loaded ===');

/**
 * Wait for EmailJS library to load
 */
function waitForEmailJS(timeout = 5000) {
  return new Promise((resolve, reject) => {
    const startTime = Date.now();
    
    const check = () => {
      if (typeof emailjs !== 'undefined') {
        console.log('✓ EmailJS library detected');
        resolve();
        return;
      }
      
      if (Date.now() - startTime > timeout) {
        console.error('❌ Timeout waiting for EmailJS');
        reject(new Error('EmailJS library failed to load'));
        return;
      }
      
      setTimeout(check, 50);
    };
    
    check();
  });
}

/**
 * Initialize EmailJS
 */
async function initEmailJS() {
  try {
    await waitForEmailJS();
    emailjs.init(EMAILJS_PUBLIC_KEY);
    console.log('✓ EmailJS initialized successfully');
    return true;
  } catch (error) {
    console.error('❌ Failed to initialize EmailJS:', error);
    return false;
  }
}

/**
 * Initialize hero form click handler
 */
function initHeroForm() {
  console.log('Setting up hero form...');
  
  const heroSubmitBtn = document.getElementById('heroSubmitBtn');
  const heroEmail = document.getElementById('heroEmail');

  console.log('✓ Button found:', !!heroSubmitBtn);
  console.log('✓ Email input found:', !!heroEmail);

  if (!heroSubmitBtn || !heroEmail) {
    console.error('❌ Form elements not found!');
    return;
  }

  console.log('✓ Form elements found, adding listener...');
  heroSubmitBtn.addEventListener('click', handleHeroFormSubmit);
  console.log('✓ Click listener attached to button');
}

/**
 * Handle hero form submission
 */
async function handleHeroFormSubmit(e) {
  e.preventDefault();
  e.stopPropagation();
  
  console.log('=== Form Submit Triggered ===');

  const heroSubmitBtn = document.getElementById('heroSubmitBtn');
  const heroEmail = document.getElementById('heroEmail');

  const emailValue = heroEmail.value.trim();
  console.log('Email value:', emailValue);

  // Validate email
  if (!emailValue) {
    alert('Please enter an email address');
    console.warn('Email is empty');
    return;
  }

  if (!heroEmail.validity.valid) {
    alert('Please enter a valid email address');
    console.warn('Email is invalid format');
    return;
  }

  console.log('✓ Email validated:', emailValue);

  // Check if EmailJS is available
  if (typeof emailjs === 'undefined') {
    console.error('❌ EmailJS not loaded!');
    alert('Email service not available. Please try again.');
    return;
  }

  // Show loading state
  heroSubmitBtn.textContent = 'Sending…';
  heroSubmitBtn.disabled = true;

  try {
    console.log('Sending email via EmailJS...');
    console.log('Service ID:', EMAIL_SERVICE_ID);
    console.log('Template ID:', EMAIL_TEMPLATE_ID);

    const response = await emailjs.send(
      EMAIL_SERVICE_ID,
      EMAIL_TEMPLATE_ID,
      {
        user_email: emailValue,
        to_email: RECIPIENT_EMAIL
      }
    );

    console.log('✓ EmailJS Response:', response);

    if (response.status === 200) {
      console.log('✓ Email sent successfully!');
      heroSubmitBtn.textContent = 'Sent! ✓';
      heroEmail.value = '';
      
      setTimeout(() => {
        heroSubmitBtn.textContent = 'Contact';
        heroSubmitBtn.disabled = false;
      }, 2000);
    }
  } catch (error) {
    console.error('❌ EmailJS Error:', error);
    console.error('Error message:', error.message);
    console.error('Error text:', error.text);
    
    heroSubmitBtn.textContent = 'Error, try again';
    heroSubmitBtn.disabled = false;
    
    setTimeout(() => {
      heroSubmitBtn.textContent = 'Contact';
    }, 2000);
  }
}

/**
 * Initialize contact form handler
 */
function initContactForm() {
  console.log('Setting up contact form...');
  
  const contactSubmitBtn = document.getElementById('contactSubmitBtn');
  const contactName = document.getElementById('contactName');
  const contactEmail = document.getElementById('contactEmail');
  const contactSubject = document.getElementById('contactSubject');
  const contactMessage = document.getElementById('contactMessage');

  if (!contactSubmitBtn || !contactName || !contactEmail || !contactSubject || !contactMessage) {
    console.warn('⚠ Contact form elements not found, skipping...');
    return;
  }

  console.log('✓ Contact form elements found, adding listener...');
  contactSubmitBtn.addEventListener('click', handleContactFormSubmit);
  console.log('✓ Click listener attached to contact button');
}

/**
 * Handle contact form submission
 */
async function handleContactFormSubmit(e) {
  e.preventDefault();
  e.stopPropagation();
  
  console.log('=== Contact Form Submit Triggered ===');

  const contactSubmitBtn = document.getElementById('contactSubmitBtn');
  const contactName = document.getElementById('contactName');
  const contactEmail = document.getElementById('contactEmail');
  const contactSubject = document.getElementById('contactSubject');
  const contactMessage = document.getElementById('contactMessage');

  const name = contactName.value.trim();
  const email = contactEmail.value.trim();
  const subject = contactSubject.value.trim();
  const message = contactMessage.value.trim();

  console.log('Form data:', { name, email, subject, message });

  // Validate inputs
  if (!name || !email || !subject || !message) {
    alert('Please fill in all fields');
    console.warn('One or more fields are empty');
    return;
  }

  if (!contactEmail.validity.valid) {
    alert('Please enter a valid email address');
    console.warn('Email is invalid format');
    return;
  }

  console.log('✓ Form validated');

  // Check if EmailJS is available
  if (typeof emailjs === 'undefined') {
    console.error('❌ EmailJS not loaded!');
    alert('Email service not available. Please try again.');
    return;
  }

  // Show loading state
  contactSubmitBtn.textContent = 'Sending…';
  contactSubmitBtn.disabled = true;

  try {
    console.log('Sending contact form via EmailJS...');

    const response = await emailjs.send(
      EMAIL_SERVICE_ID,
      EMAIL_TEMPLATE_ID,
      {
        name: name,
        email: email,
        subject: subject,
        message: message,
        to_email: RECIPIENT_EMAIL
      }
    );

    console.log('✓ EmailJS Response:', response);

    if (response.status === 200) {
      console.log('✓ Contact form sent successfully!');
      contactSubmitBtn.textContent = 'Sent! ✓';
      
      // Clear form
      contactName.value = '';
      contactEmail.value = '';
      contactSubject.value = '';
      contactMessage.value = '';
      
      setTimeout(() => {
        contactSubmitBtn.textContent = 'Send Message →';
        contactSubmitBtn.disabled = false;
      }, 2000);
    }
  } catch (error) {
    console.error('❌ EmailJS Error:', error);
    console.error('Error message:', error.message);
    
    contactSubmitBtn.textContent = 'Error, try again';
    contactSubmitBtn.disabled = false;
    
    setTimeout(() => {
      contactSubmitBtn.textContent = 'Send Message →';
    }, 2000);
  }
}

/**
 * Main initialization
 */
async function initialize() {
  console.log('Initializing application...');
  
  // Initialize EmailJS first
  const emailjsReady = await initEmailJS();
  
  if (emailjsReady) {
    // Then initialize both forms
    initHeroForm();
    initContactForm();
  } else {
    console.error('❌ Could not initialize EmailJS');
  }
}

// Start initialization when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initialize);
} else {
  // DOM already loaded
  initialize();
}

console.log('=== Script.js setup complete ===');



