/**
 * NexusAuth - Interactive Application Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  // ---------------- DOM References ----------------
  const body = document.body;
  const themeToggle = document.getElementById('themeToggle');
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');
  const switchTabButtons = document.querySelectorAll('.switch-tab-btn');
  const forgotPasswordLink = document.getElementById('forgotPasswordLink');
  const backToSigninBtn = document.getElementById('backToSigninBtn');
  const quickFillBtn = document.getElementById('quickFillBtn');
  const toastContainer = document.getElementById('toastContainer');

  // Forms
  const signinForm = document.getElementById('signinForm');
  const signupForm = document.getElementById('signupForm');
  const forgotForm = document.getElementById('forgotForm');

  // ---------------- Theme Management ----------------
  const savedTheme = localStorage.getItem('nexus_auth_theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
  body.setAttribute('data-theme', initialTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('nexus_auth_theme', newTheme);
    showToast('Theme Changed', `Switched to ${newTheme} mode.`, 'info');
  });

  // ---------------- Tab Navigation ----------------
  function switchTab(targetTabId) {
    tabButtons.forEach(btn => {
      const isActive = btn.getAttribute('data-tab') === targetTabId;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    tabContents.forEach(content => {
      const isTarget = content.id === targetTabId;
      content.classList.toggle('active', isTarget);
    });

    // Clear any residual error messages on tab switch
    clearAllErrors();
  }

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      switchTab(btn.getAttribute('data-tab'));
    });
  });

  switchTabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-target');
      switchTab(target);
    });
  });

  if (forgotPasswordLink) {
    forgotPasswordLink.addEventListener('click', () => {
      switchTab('forgot');
    });
  }

  if (backToSigninBtn) {
    backToSigninBtn.addEventListener('click', () => {
      switchTab('signin');
    });
  }

  // ---------------- Password Show/Hide Toggle ----------------
  const togglePasswordButtons = document.querySelectorAll('.toggle-password');
  togglePasswordButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const input = document.getElementById(targetId);
      if (!input) return;

      const isPassword = input.getAttribute('type') === 'password';
      input.setAttribute('type', isPassword ? 'text' : 'password');
      btn.classList.toggle('visible', isPassword);
    });
  });

  // ---------------- Password Strength Checker ----------------
  const signupPassword = document.getElementById('signupPassword');
  const strengthContainer = document.getElementById('strengthContainer');
  const strengthText = document.getElementById('strengthText');

  function calculatePasswordStrength(pass) {
    if (!pass) return { score: 0, label: 'None', className: '' };

    let score = 0;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;

    switch (score) {
      case 1:
        return { score: 1, label: 'Weak', className: 'strength-weak' };
      case 2:
        return { score: 2, label: 'Fair', className: 'strength-fair' };
      case 3:
        return { score: 3, label: 'Good', className: 'strength-good' };
      case 4:
        return { score: 4, label: 'Strong', className: 'strength-strong' };
      default:
        return { score: 0, label: 'None', className: '' };
    }
  }

  if (signupPassword) {
    signupPassword.addEventListener('input', () => {
      const val = signupPassword.value;
      const { label, className } = calculatePasswordStrength(val);

      strengthContainer.className = 'strength-meter-container';
      if (className) {
        strengthContainer.classList.add(className);
      }
      strengthText.textContent = label;
    });
  }

  // ---------------- Demo Autofill Button ----------------
  if (quickFillBtn) {
    quickFillBtn.addEventListener('click', () => {
      switchTab('signin');
      const emailInput = document.getElementById('signinEmail');
      const passwordInput = document.getElementById('signinPassword');
      const rememberMe = document.getElementById('rememberMe');

      emailInput.value = 'alex.developer@example.com';
      passwordInput.value = 'NexusDemo#2026';
      rememberMe.checked = true;

      clearError('signinEmail');
      clearError('signinPassword');

      showToast('Autofilled Demo Info', 'Demo credentials loaded successfully.', 'info');
    });
  }

  // ---------------- Validation Helpers ----------------
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function setError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorEl = document.getElementById(`${fieldId}Error`);
    if (field && field.closest('.form-group')) {
      field.closest('.form-group').classList.add('has-error');
    }
    if (errorEl) {
      errorEl.textContent = message;
    }
  }

  function clearError(fieldId) {
    const field = document.getElementById(fieldId);
    const errorEl = document.getElementById(`${fieldId}Error`);
    if (field && field.closest('.form-group')) {
      field.closest('.form-group').classList.remove('has-error');
    }
    if (errorEl) {
      errorEl.textContent = '';
    }
  }

  function clearAllErrors() {
    document.querySelectorAll('.form-group.has-error').forEach(group => {
      group.classList.remove('has-error');
    });
    document.querySelectorAll('.error-msg').forEach(msg => {
      msg.textContent = '';
    });
  }

  // Attach live cleanup on input
  ['signinEmail', 'signinPassword', 'signupName', 'signupEmail', 'signupPassword', 'signupConfirmPassword', 'forgotEmail'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => clearError(id));
    }
  });

  const termsCheck = document.getElementById('termsCheck');
  if (termsCheck) {
    termsCheck.addEventListener('change', () => {
      if (termsCheck.checked) {
        document.getElementById('termsError').textContent = '';
      }
    });
  }

  // ---------------- Toast Notifications ----------------
  function showToast(title, message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    let iconClass = 'fa-solid fa-circle-info';
    if (type === 'success') iconClass = 'fa-solid fa-circle-check';
    if (type === 'error') iconClass = 'fa-solid fa-circle-exclamation';

    toast.innerHTML = `
      <i class="${iconClass} toast-icon"></i>
      <div class="toast-content">
        <div class="toast-title">${title}</div>
        <div class="toast-message">${message}</div>
      </div>
      <button class="toast-close" aria-label="Close notification"><i class="fa-solid fa-xmark"></i></button>
    `;

    toast.querySelector('.toast-close').addEventListener('click', () => {
      removeToast(toast);
    });

    toastContainer.appendChild(toast);

    // Auto dismiss after 4 seconds
    setTimeout(() => {
      removeToast(toast);
    }, 4200);
  }

  function removeToast(toast) {
    if (!toast || toast.classList.contains('toast-hiding')) return;
    toast.classList.add('toast-hiding');
    setTimeout(() => {
      if (toast.parentElement) {
        toast.parentElement.removeChild(toast);
      }
    }, 300);
  }

  // ---------------- Form Submissions (Simulated Auth) ----------------

  // 1. Sign In
  if (signinForm) {
    signinForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearAllErrors();

      const email = document.getElementById('signinEmail').value.trim();
      const password = document.getElementById('signinPassword').value;
      const submitBtn = document.getElementById('signinSubmitBtn');

      let isValid = true;

      if (!email) {
        setError('signinEmail', 'Please enter your email address');
        isValid = false;
      } else if (!isValidEmail(email)) {
        setError('signinEmail', 'Please enter a valid email address');
        isValid = false;
      }

      if (!password) {
        setError('signinPassword', 'Please enter your password');
        isValid = false;
      } else if (password.length < 6) {
        setError('signinPassword', 'Password must be at least 6 characters');
        isValid = false;
      }

      if (!isValid) return;

      // Simulate API call
      submitBtn.classList.add('loading');
      try {
        await new Promise(resolve => setTimeout(resolve, 1200));

        showToast('Login Successful!', `Welcome back, ${email.split('@')[0]}!`, 'success');
        signinForm.reset();
      } catch (err) {
        showToast('Authentication Error', 'Invalid email or password. Please try again.', 'error');
      } finally {
        submitBtn.classList.remove('loading');
      }
    });
  }

  // 2. Sign Up
  if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearAllErrors();

      const name = document.getElementById('signupName').value.trim();
      const email = document.getElementById('signupEmail').value.trim();
      const password = document.getElementById('signupPassword').value;
      const confirmPassword = document.getElementById('signupConfirmPassword').value;
      const terms = document.getElementById('termsCheck').checked;
      const submitBtn = document.getElementById('signupSubmitBtn');

      let isValid = true;

      if (!name) {
        setError('signupName', 'Full name is required');
        isValid = false;
      }

      if (!email) {
        setError('signupEmail', 'Email address is required');
        isValid = false;
      } else if (!isValidEmail(email)) {
        setError('signupEmail', 'Please provide a valid work email');
        isValid = false;
      }

      if (!password) {
        setError('signupPassword', 'Password is required');
        isValid = false;
      } else if (password.length < 8) {
        setError('signupPassword', 'Password must be at least 8 characters long');
        isValid = false;
      }

      if (!confirmPassword) {
        setError('signupConfirmPassword', 'Please confirm your password');
        isValid = false;
      } else if (password !== confirmPassword) {
        setError('signupConfirmPassword', 'Passwords do not match');
        isValid = false;
      }

      if (!terms) {
        document.getElementById('termsError').textContent = 'You must accept the terms and privacy policy';
        isValid = false;
      }

      if (!isValid) return;

      // Simulate registration
      submitBtn.classList.add('loading');
      try {
        await new Promise(resolve => setTimeout(resolve, 1400));
        showToast('Account Created!', 'Welcome aboard! Your trial account is ready.', 'success');
        signupForm.reset();
        strengthContainer.className = 'strength-meter-container';
        strengthText.textContent = 'None';
        setTimeout(() => switchTab('signin'), 1000);
      } catch (err) {
        showToast('Sign up Failed', 'An error occurred during account creation.', 'error');
      } finally {
        submitBtn.classList.remove('loading');
      }
    });
  }

  // 3. Forgot Password
  if (forgotForm) {
    forgotForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearAllErrors();

      const email = document.getElementById('forgotEmail').value.trim();
      const submitBtn = document.getElementById('forgotSubmitBtn');

      let isValid = true;
      if (!email) {
        setError('forgotEmail', 'Please enter your registered email');
        isValid = false;
      } else if (!isValidEmail(email)) {
        setError('forgotEmail', 'Please enter a valid email address');
        isValid = false;
      }

      if (!isValid) return;

      submitBtn.classList.add('loading');
      try {
        await new Promise(resolve => setTimeout(resolve, 1200));
        showToast('Reset Link Dispatched', `Check ${email} for instructions to reset your password.`, 'success');
        forgotForm.reset();
      } catch (err) {
        showToast('Request Failed', 'Could not process password reset request.', 'error');
      } finally {
        submitBtn.classList.remove('loading');
      }
    });
  }

  // Social Auth Buttons simulation
  document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const provider = btn.querySelector('span')?.textContent || 'Provider';
      showToast('OAuth Triggered', `Redirecting to authenticate with ${provider}...`, 'info');
    });
  });
});
