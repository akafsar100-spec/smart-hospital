document.addEventListener('DOMContentLoaded', () => {
    const steps = {
        email: document.getElementById('step-email'),
        otp: document.getElementById('step-otp'),
        password: document.getElementById('step-password'),
        success: document.getElementById('step-success')
    };

    const forms = {
        email: document.getElementById('form-email'),
        otp: document.getElementById('form-otp'),
        password: document.getElementById('form-password')
    };

    const otpInputs = document.querySelectorAll('.otp-input');
    const otpError = document.getElementById('otp-error');
    const passwordError = document.getElementById('password-error');
    const FAKE_OTP = '1234';

    // Transition helper
    function showStep(stepName) {
        Object.values(steps).forEach(step => step.classList.remove('active'));
        steps[stepName].classList.add('active');
    }

    // Step 1: Email Submission
    forms.email.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        console.log('Sending OTP to:', email);
        
        // Simulate API call
        const btn = forms.email.querySelector('button');
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        btn.disabled = true;

        setTimeout(() => {
            showStep('otp');
            otpInputs[0].focus();
            btn.innerHTML = 'Send OTP';
            btn.disabled = false;
        }, 1500);
    });

    // Step 2: OTP Logic
    otpInputs.forEach((input, index) => {
        input.addEventListener('input', (e) => {
            if (e.target.value.length === 1 && index < otpInputs.length - 1) {
                otpInputs[index + 1].focus();
            }
        });

        input.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && !e.target.value && index > 0) {
                otpInputs[index - 1].focus();
            }
        });
    });

    forms.otp.addEventListener('submit', (e) => {
        e.preventDefault();
        const enteredOtp = Array.from(otpInputs).map(input => input.value).join('');
        
        if (enteredOtp === FAKE_OTP) {
            otpError.classList.add('hidden');
            showStep('password');
        } else {
            otpError.classList.remove('hidden');
            otpInputs.forEach(input => {
                input.style.borderColor = 'var(--error)';
                setTimeout(() => input.style.borderColor = '', 2000);
            });
        }
    });

    // Step 3: Password Logic
    forms.password.addEventListener('submit', (e) => {
        e.preventDefault();
        const newPass = document.getElementById('new-password').value;
        const confirmPass = document.getElementById('confirm-password').value;

        if (newPass === confirmPass) {
            passwordError.classList.add('hidden');
            const btn = forms.password.querySelector('button');
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Updating...';
            btn.disabled = true;

            setTimeout(() => {
                showStep('success');
            }, 1500);
        } else {
            passwordError.classList.remove('hidden');
        }
    });

    // Resend OTP simulation
    document.getElementById('resend-otp').addEventListener('click', (e) => {
        const btn = e.target;
        btn.textContent = 'Sent!';
        btn.disabled = true;
        setTimeout(() => {
            btn.textContent = 'Resend Code';
            btn.disabled = false;
        }, 3000);
    });
});
