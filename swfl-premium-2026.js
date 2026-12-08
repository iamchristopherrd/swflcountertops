const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

function closeMenu() {
  menuButton?.setAttribute('aria-expanded', 'false');
  nav?.classList.remove('is-open');
  document.body.classList.remove('menu-open');
}

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  nav.classList.toggle('is-open', !isOpen);
  document.body.classList.toggle('menu-open', !isOpen);
});

nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
window.addEventListener('resize', () => { if (window.innerWidth > 820) closeMenu(); });

const tabs = document.querySelectorAll('.material-tab');
const panels = document.querySelectorAll('.material-panel');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const material = tab.dataset.material;
    tabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', String(active));
    });
    panels.forEach((panel) => {
      const active = panel.dataset.panel === material;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
  });
});

document.querySelectorAll('.accordion details').forEach((detail) => {
  detail.addEventListener('toggle', () => {
    if (!detail.open) return;
    document.querySelectorAll('.accordion details').forEach((other) => {
      if (other !== detail) other.open = false;
    });
  });
});

const requestType = document.querySelector('#request-type');
const appointmentFields = document.querySelectorAll('.appointment-field');
const appointmentNote = document.querySelector('#appointment-note');
const preferredDate = document.querySelector('#preferred-date');
const preferredTime = document.querySelector('#preferred-time');

function updateAppointmentFields() {
  const appointment = requestType?.value === 'Request an appointment';
  appointmentFields.forEach((field) => { field.hidden = !appointment; });
  appointmentNote.hidden = !appointment;
  preferredDate.disabled = !appointment;
  preferredTime.disabled = !appointment;
  preferredDate.required = appointment;
  preferredTime.required = appointment;
}

requestType?.addEventListener('change', updateAppointmentFields);
updateAppointmentFields();

if (preferredDate) {
  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  preferredDate.min = today.toISOString().split('T')[0];
}

const form = document.querySelector('#estimate-form');
const status = document.querySelector('#form-status');

form?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const submit = form.querySelector('button[type="submit"]');
  const originalText = submit.textContent;

  if (form.company.value) return;

  submit.disabled = true;
  submit.textContent = 'Sending…';
  status.textContent = '';
  status.className = 'form-status';

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });

    if (!response.ok) throw new Error('Submission failed');

    status.textContent = 'Thank you. Your request was sent successfully. We will contact you soon.';
    status.classList.add('success');
    form.reset();
    updateAppointmentFields();
  } catch (error) {
    status.textContent = 'We could not send the form. Please call or text (239) 766-1001.';
    status.classList.add('error');
  } finally {
    submit.disabled = false;
    submit.textContent = originalText;
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();
