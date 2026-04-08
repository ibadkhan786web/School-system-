// =====================================
//  Admissions Form Handler
// =====================================

document.addEventListener('DOMContentLoaded', () => {
  // Prevent future dates in the date-of-birth field
  const dobField = document.getElementById('dob');
  if (dobField) {
    dobField.max = new Date().toISOString().split('T')[0];
  }

  const form = document.getElementById('admissionsForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Basic HTML5 validation
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Hide form fields, show success panel
    Array.from(form.children).forEach(child => {
      if (child.id !== 'admSuccess') child.style.display = 'none';
    });

    const success = document.getElementById('admSuccess');
    if (success) {
      success.style.display = 'block';
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
});
