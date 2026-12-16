// Drill 3 - real-time email validation with a regular expression
const emailInput = document.getElementById('email');
const message = document.getElementById('email-message');

// something@domain.tld  (letters, digits, . _ % + - before @; a domain with at least one dot after it)
const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

emailInput.addEventListener('input', () => {
  const value = emailInput.value.trim();

  if (value === '') {                    // nothing typed yet: neutral
    emailInput.className = '';
    message.className = 'message';
    message.textContent = '';
    return;
  }

  if (emailPattern.test(value)) {
    emailInput.className = 'valid';
    message.className = 'message ok';
    message.textContent = '✔ Looks good!';
  } else {
    emailInput.className = 'invalid';
    message.className = 'message error';
    message.textContent = '✖ Please enter a valid email, e.g. name@example.com';
  }
});
