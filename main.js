/* Mulberry Digital Solutions — main.js */

/* ── SCROLL REVEAL ── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(el => {
    if (el.isIntersecting) {
      el.target.classList.add('visible');
      observer.unobserve(el.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* ── SUBTLE CARD TILT ── */
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) document.querySelectorAll('.service-card, .review-card, .contact-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    card.style.transform = `translateY(-8px) rotateX(${y}deg) rotateY(${x}deg)`;
    card.style.transition = 'transform 0.1s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.4s ease';
  });
});

/* ── NAV TINT ON SCROLL ── */
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ── WHATSAPP CHAT BUBBLE ── */
(function () {
  const WA_NUMBER = '919747689727';

  // Build the HTML and inject into .wa-float
  const float = document.querySelector('.wa-float');
  if (!float) return;

  // Get current time for bubble timestamp
  const now = new Date();
  const time = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

  float.innerHTML = `
    <div class="wa-window" id="waWindow">
      <div class="wa-header">
        <div class="wa-header-avatar">
          <img src="og logo.png" alt="Mulberry" onerror="this.style.display='none';this.parentElement.textContent='M'">
        </div>
        <div class="wa-header-info">
          <div class="wa-header-name">Mulberry Digital Solutions</div>
          <div class="wa-header-status">
            <span class="wa-status-dot"></span> Online
          </div>
        </div>
        <button class="wa-close" id="waClose" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
      </div>

      <div class="wa-body">
        <div class="wa-bubble">
          <p>Hi there!<br>How can we help you today?</p>
          <div class="wa-bubble-time">${time}</div>
        </div>
      </div>

      <div class="wa-footer">
        <textarea class="wa-input" id="waInput" placeholder="Type a message..." rows="1"></textarea>
        <button class="wa-send" id="waSend" aria-label="Send">
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
          </svg>
        </button>
      </div>
    </div>

    <button class="wa-toggle" id="waToggle" aria-label="Chat on WhatsApp">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
    </button>
  `;

  const window_el = document.getElementById('waWindow');
  const toggle    = document.getElementById('waToggle');
  const close_btn = document.getElementById('waClose');
  const input     = document.getElementById('waInput');
  const send_btn  = document.getElementById('waSend');

  // Open / close
  toggle.addEventListener('click', () => {
    window_el.classList.toggle('open');
    if (window_el.classList.contains('open')) input.focus();
  });

  close_btn.addEventListener('click', () => {
    window_el.classList.remove('open');
  });

  // Auto-resize textarea
  input.addEventListener('input', () => {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 80) + 'px';
  });

  // Send — redirect to WhatsApp with typed message
  function sendMessage() {
    const msg = input.value.trim();
    if (!msg) return;
    const websiteMessage = `Website Enquiry\n${msg}`;
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(websiteMessage)}`;
    window.open(url, '_blank', 'noopener');
    input.value = '';
    input.style.height = 'auto';
  }

  send_btn.addEventListener('click', sendMessage);

  // Send on Enter (Shift+Enter for new line)
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });

  // Close when clicking outside
  document.addEventListener('click', e => {
    if (!float.contains(e.target)) {
      window_el.classList.remove('open');
    }
  });
})();
