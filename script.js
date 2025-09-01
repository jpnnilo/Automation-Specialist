// ========== Configuration ==========
const OWNER_EMAIL = document.body.dataset.ownerEmail || 'your.email@example.com';

// ========== Projects Data ==========
// Add your screenshots to /assets/projects and update the 'images' arrays below.
// You can add any number of images per project.
const PROJECTS = {
  'lead-qualifier': {
    title: 'Lead Qualifier',
    desc: 'This workflow takes Tally form submissions from the website into Airtable as the trigger, checks budget, researches the company with OpenAI, qualifies the lead with a Vapi AI call, and if the lead is interested, OpenAI generates proposal content which is automatically sent through PandaDoc as a ready-to-share document.',
    tools: ['Make (Integromat)', 'Tally', 'Airtable', 'OpenAI','Vapi','Gmail','Slack','PandaDoc','API Integration'],
    links: { case: '#', live: '#' },
    images: [
      'assets/projects/lead qualifier.png'
    ],
    overview:'The Lead Qualifier built in Make (Integromat) streamlines the process of capturing and managing website leads. It leverages AI to automatically evaluate incoming leads, enriches the data through connected apps, and generates tailored business proposals without manual effort. With Vapi integrated, the system can automatically call qualified leads and, if they express interest, trigger an immediate proposal. The automation ensures that leads are handled quickly, consistently, and with personalized communication.',
    highlights:['Seamless integrations with tools like Airtable, Gmail, Slack, PandaDoc, and more.','AI-powered qualification to assess lead quality and readiness.','Automated workflows that connect CRM, communication, and document generation in a single pipeline.','Real-time notifications through Slack and email, ensuring no lead is missed.','End-to-end proposal generation using PandaDoc, with data flowing directly from captured leads.'],
    outcome:['Reduced manual effort.','Faster, more personalized responses through automated calls and instant proposals.','Consistent handling of all leads.','Scales smoothly with growing demand.'],

  },
  'onboarding': {
    title: 'Onboarding',
    desc: 'Whenever a manager submits a form, the data is added to Google Sheets, which triggers the automation to create a new Google Workspace user account, update their details such as manager, job title, and employment type, then search Zendesk for the onboarding ticket and update it with the new credentials so the manager receives everything automatically',
    tools: ['Make (Integromat)', 'Google Sheets', 'Google Workspace Admin', 'Zendesk'],
    links: { case: '#', live: '#' },
    images: [
      'assets/projects/onboarding.png'
    ],
    overview:'This automation streamlines employee onboarding by connecting Google Workspace and Zendesk. When a manager submits a form, the data is logged into Google Sheets, which triggers the automatic creation of a new Google Workspace user account. The workflow updates details like manager, job title, and employment type, then searches Zendesk for the related onboarding ticket and updates it with the new credentials. The manager receives everything automatically, removing delays and manual work.',
    highlights:['Seamless integration between Google Sheets, Google Workspace Admin, and Zendesk.','Automated account creation and user detail updates.','Real-time syncing of credentials into Zendesk onboarding tickets.','Manager receives credentials without manual IT intervention.','Runs on a timed trigger to ensure consistent execution.'],
    outcome:['Reduced manual effort in onboarding.','Faster account creation and ticket updates.','Consistent, error-free handling of new hires.','Smooth scaling as more employees are onboarded.'],
  },
  'content-repurposing': {
    title: 'Content Repurposing',
    desc: 'When a new file is uploaded to Google Drive, the automation transcribes it with OpenAI, generates 1–3 social media posts, loops through the posts without extra modules, adds them to Buffer for scheduling, and creates a new database entry in Notion to track each published post.',
    tools: ['Zapier', 'OpenAI Transcript', 'OpenAI Conversation', 'Buffer', 'Social Media', 'Notion'],
    links: { case: '#', live: '#' },
    images: [
      'assets/projects/Content Repurposing.png'
    ],
    overview:'This automation streamlines the process of repurposing content uploaded to Google Drive. When a new file is added, it’s automatically transcribed with OpenAI, turned into 1–3 social media posts, queued in Buffer for scheduling, and logged into Notion for tracking. The workflow ensures that every piece of content is captured, repurposed, and published with minimal manual effort.',
    highlights:['Seamless integrations with Google Drive, OpenAI, Buffer, and Notion.','AI-powered transcription and post generation.','Automated looping to handle multiple posts without extra modules.','Real-time scheduling through Buffer.','Centralized tracking in Notion for easy reference.'],
    outcome:['Reduced manual effort.','Faster, more personalized content repurposing.','Consistent publishing workflow across all channels.','Scales smoothly with growing content volume.'],
  }
};

// ========== Mobile Nav Toggle ==========
const nav = document.querySelector('.nav');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.getElementById('nav-menu');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    const expanded = nav.getAttribute('aria-expanded') === 'true';
    nav.setAttribute('aria-expanded', String(!expanded));
    navToggle.setAttribute('aria-expanded', String(!expanded));
  });
  navMenu?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      nav.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ========== Scroll Spy ==========
const links = Array.from(document.querySelectorAll('.nav-link'));
const sections = links.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const id = '#' + entry.target.id;
    const link = links.find(a => a.getAttribute('href') === id);
    if (!link) return;
    if (entry.isIntersecting) {
      links.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
}, { rootMargin: '-50% 0px -50% 0px', threshold: 0.01 });
sections.forEach(section => observer.observe(section));

// ========== Accent color toggle ==========
const toggle = document.getElementById('accentToggle');
if (toggle) {
  const loadAccent = () => {
    const saved = localStorage.getItem('accentTheme');
    if (saved === 'green') document.body.classList.add('theme-green');
  };
  const saveAccent = () => {
    const isGreen = document.body.classList.toggle('theme-green');
    localStorage.setItem('accentTheme', isGreen ? 'green' : 'blue');
  };
  loadAccent();
  toggle.addEventListener('click', saveAccent);
}

// ========== Contact Form (mailto) ==========
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    let ok = true;
    const errName = document.getElementById('err-name');
    const errEmail = document.getElementById('err-email');
    const errMsg = document.getElementById('err-message');
    errName.textContent = '';
    errEmail.textContent = '';
    errMsg.textContent = '';

    if (!name) { errName.textContent = 'Please enter your name.'; ok = false; }
    if (!email || !/^\\S+@\\S+\\.\\S+$/.test(email)) { errEmail.textContent = 'Please enter a valid email.'; ok = false; }
    if (!message) { errMsg.textContent = 'Please share a few details.'; ok = false; }

    if (!ok) return;

    const subject = `New inquiry from ${name}`;
    const body = `Name: ${name}
Email: ${email}

Project details:
${message}

--
Sent from my portfolio site.`;

    const url = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = url;
    alert('Thanks! Your email client should open shortly. If not, email me directly at ' + OWNER_EMAIL + '.');
    form.reset();
  });
}

// ========== Footer Year ==========
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ========== Project Modal Logic ==========
const modal = document.getElementById('projectModal');
const dialog = modal?.querySelector('.project-dialog');
const imgEl = modal?.querySelector('#pm-image');
const titleEl = modal?.querySelector('#pm-title');
const descEl = modal?.querySelector('#pm-desc');
const overviewEl = modal?.querySelector('#pm-overview');  
const highlightsEl = modal?.querySelector('#pm-highlights');  
const outcomeEl = modal?.querySelector('#pm-outcome');  
const tagsEl = modal?.querySelector('#pm-tags');
const thumbsEl = modal?.querySelector('#pm-thumbs');
const caseEl = modal?.querySelector('#pm-case');
const liveEl = modal?.querySelector('#pm-live');
let currentProjectId = null;
let currentIndex = 0;
let lastFocused = null;

// Trap focus inside the dialog for accessibility
// Trap focus inside the dialog for accessibility
function trapFocus(e) {
  if (!modal.classList.contains('open')) return;
  if (e.key !== 'Tab') return;
  const focusable = dialog.querySelectorAll('a, button, input, textarea, [tabindex]:not([tabindex="-1"])');
  const focusableArr = Array.from(focusable).filter(el => !el.hasAttribute('disabled'));
  if (focusableArr.length === 0) return;
  const first = focusableArr[0];
  const last = focusableArr[focusableArr.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}

function openProject(id, index = 0) {
  const data = PROJECTS[id];
  if (!data) return;
  currentProjectId = id;
  currentIndex = index;

  // Populate content
  titleEl.textContent = data.title;
  // descEl.textContent = data.desc;
  overviewEl.textContent = data.overview;
  tagsEl.innerHTML = '';
  data.tools.forEach(t => {
    const li = document.createElement('li');
    li.textContent = t;
    tagsEl.appendChild(li);
  });  

  highlightsEl.innerHTML = '';
  data.highlights.forEach(t => {
    const li = document.createElement('li');
    li.textContent = t;
    highlightsEl.appendChild(li);
  });
  outcomeEl.innerHTML = '';
  data.outcome.forEach(t => {
    const li = document.createElement('li');
    li.textContent = t;
    outcomeEl.appendChild(li);
  });
  

  // Links (hide if missing)
  if (data.links?.case && data.links.case !== '#') {
    caseEl.href = data.links.case; caseEl.style.display = '';
  } else { caseEl.style.display = 'none'; }
  if (data.links?.live && data.links.live !== '#') {
    liveEl.href = data.links.live; liveEl.style.display = '';
  } else { liveEl.style.display = 'none'; }

  // Main image
  setImage(currentIndex);

  

  // Show modal
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('disable-scroll');

  lastFocused = document.activeElement;
  modal.querySelector('.pm-close').focus();
}

function closeProject() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('disable-scroll');
  if (lastFocused) lastFocused.focus();
}

function setImage(index) {
  const data = PROJECTS[currentProjectId];
  if (!data) return;
  if (index < 0) index = data.images.length - 1;
  if (index >= data.images.length) index = 0;
  currentIndex = index;
  const src = data.images[index];
  imgEl.src = src;
  imgEl.alt = `${data.title} — Screenshot ${index + 1}`;
  // update thumbs current
  thumbsEl.querySelectorAll('button').forEach((b, i) => {
    if (i === index) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
  });
}

// Hook up click handlers on cards
document.querySelectorAll('.project-card[data-project]').forEach(card => {
  const id = card.getAttribute('data-project');
  // Prevent modal when clicking the explicit links inside the card
  card.addEventListener('click', (e) => {
    if (e.target.closest('.project-links a')) return;
    openProject(id, 0);
  });
  // Keyboard activation
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openProject(id, 0);
    }
  });
});

// Modal controls
modal?.addEventListener('click', (e) => {
  if (e.target.matches('[data-close]')) { closeProject(); }
});
document.addEventListener('keydown', (e) => {
  if (!modal.classList.contains('open')) return;
  if (e.key === 'Escape') closeProject();
  if (e.key === 'ArrowRight') setImage(currentIndex + 1);
  if (e.key === 'ArrowLeft') setImage(currentIndex - 1);
  trapFocus(e);
});
modal?.querySelector('[data-next]')?.addEventListener('click', () => setImage(currentIndex + 1));
modal?.querySelector('[data-prev]')?.addEventListener('click', () => setImage(currentIndex - 1));

