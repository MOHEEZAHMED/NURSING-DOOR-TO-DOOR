const form = document.getElementById('contactForm');
const alertBox = document.querySelector('.alert');

if (form) {
  form.addEventListener('submit', submitForm);
}

function submitForm(e) {
  e.preventDefault();

  const submitButton = form.querySelector('button[type="submit"]');
  const originalButtonText = submitButton ? submitButton.textContent : 'Submit';

  if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';
  }

  fetch(form.action, {
    method: 'POST',
    body: new FormData(form),
    headers: {
      'Accept': 'application/json'
    }
  })
    .then(function (response) {
      if (response.ok) {
        showAlert('Thank you! Your message has been sent successfully.');
        form.reset();
      } else {
        return response.json().then(function (data) {
          throw new Error(data.error || 'Unable to send your message right now.');
        });
      }
    })
    .catch(function (error) {
      showAlert(error.message || 'Something went wrong. Please try again later.');
    })
    .finally(function () {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;
      }
    });
}

function showAlert(message) {
  if (!alertBox) return;

  alertBox.textContent = message;
  alertBox.style.display = 'block';

  clearTimeout(showAlert.timeout);
  showAlert.timeout = setTimeout(function () {
    alertBox.style.display = 'none';
  }, 4000);
}