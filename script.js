// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Contact form: validate, then send to Formspree without leaving the page.
// Without JavaScript the form still posts to Formspree normally.
const form = document.getElementById('contact-form');
const status = form?.querySelector('.form-status');
const button = form?.querySelector('button[type="submit"]');

function setStatus(text, kind) {
  status.textContent = text;
  status.className = 'form-status' + (kind ? ' ' + kind : '');
}

form?.addEventListener('submit', async (event) => {
  event.preventDefault();

  const fields = [...form.querySelectorAll('input[required], textarea[required]')];
  let firstInvalid = null;
  for (const field of fields) {
    const valid = field.value.trim() !== '' && field.checkValidity();
    field.setAttribute('aria-invalid', String(!valid));
    if (!valid && !firstInvalid) firstInvalid = field;
  }
  if (firstInvalid) {
    setStatus('Please fill in your name, a valid email address, and a message.', 'err');
    firstInvalid.focus();
    return;
  }

  if (form.action.includes('YOUR_FORM_ID')) {
    setStatus('This form isn’t connected yet. Please reach me on LinkedIn for now.', 'err');
    return;
  }

  button.disabled = true;
  setStatus('Sending…');
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) throw new Error(String(response.status));
    form.reset();
    fields.forEach((f) => f.removeAttribute('aria-invalid'));
    setStatus('Thanks, your message was sent. I’ll get back to you soon.', 'ok');
  } catch {
    setStatus('Sorry, the message didn’t send. Please try again, or reach me on LinkedIn.', 'err');
  } finally {
    button.disabled = false;
  }
});
