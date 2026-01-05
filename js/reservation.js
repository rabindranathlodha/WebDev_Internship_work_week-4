document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('bookingForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const dateInput = document.getElementById('date');
    const formFeedback = document.getElementById('formFeedback');

    // Set today as min date
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Reset errors
        clearErrors();

        let isValid = true;

        if (nameInput.value.trim().length < 2) {
            showError(nameInput, 'Name must be at least 2 characters');
            isValid = false;
        }

        if (!validateEmail(emailInput.value)) {
            showError(emailInput, 'Please enter a valid email');
            isValid = false;
        }

        if (phoneInput.value.length < 10) {
            showError(phoneInput, 'Please enter a valid phone number');
            isValid = false;
        }

        if (!dateInput.value) {
            showError(dateInput, 'Date is required');
            isValid = false;
        }

        if (isValid) {
            // Simulate API call
            const btn = form.querySelector('.submit-btn');
            const originalText = btn.textContent;
            btn.textContent = 'Processing...';
            btn.disabled = true;

            setTimeout(() => {
                formFeedback.textContent = `Thank you, ${nameInput.value}! Your reservation request has been received. We will contact you at ${emailInput.value} shortly.`;
                formFeedback.className = 'form-feedback success';

                btn.textContent = originalText;
                btn.disabled = false;
                form.reset();
            }, 1500);
        }
    });

    function showError(input, message) {
        const errorId = input.id + 'Error';
        const errorSpan = document.getElementById(errorId);
        input.classList.add('invalid');
        errorSpan.textContent = message;
    }

    function clearErrors() {
        const inputs = form.querySelectorAll('input, select');
        const errors = form.querySelectorAll('.error-msg');

        inputs.forEach(input => input.classList.remove('invalid'));
        errors.forEach(err => err.textContent = '');
        formFeedback.className = 'form-feedback hidden';
    }

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
});
