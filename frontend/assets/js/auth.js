// Auth Module
document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = loginForm.email.value;
      const password = loginForm.password.value;
      const btn = loginForm.querySelector('button[type="submit"]');
      
      try {
        btn.disabled = true;
        btn.innerHTML = 'Logging in...';
        
        const res = await API.auth.login({ email, password });
        setToken(res.token);
        localStorage.setItem('user', JSON.stringify(res.user));
        
        showToast('Login successful!');
        setTimeout(() => {
          window.location.href = res.user.role === 'admin' ? '/admin/dashboard.html' : '/profile.html';
        }, 1000);
      } catch (err) {
        showToast(err.message || 'Login failed', 'error');
        btn.disabled = false;
        btn.innerHTML = 'Login';
      }
    });
  }

  if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = {
        name: registerForm.name.value,
        email: registerForm.email.value,
        password: registerForm.password.value,
      };
      const btn = registerForm.querySelector('button[type="submit"]');
      
      try {
        btn.disabled = true;
        btn.innerHTML = 'Registering...';
        
        const res = await API.auth.register(data);
        setToken(res.token);
        localStorage.setItem('user', JSON.stringify(res.user));
        
        showToast('Registration successful!');
        setTimeout(() => {
          window.location.href = '/profile.html';
        }, 1000);
      } catch (err) {
        showToast(err.message || 'Registration failed', 'error');
        btn.disabled = false;
        btn.innerHTML = 'Register';
      }
    });
  }

  // Check auth routes
  const requireAuth = document.body.dataset.requireAuth === 'true';
  const requireAdmin = document.body.dataset.requireAdmin === 'true';
  
  if (requireAuth && !isLoggedIn()) {
    window.location.href = '/login.html';
  }
  
  if (requireAdmin && getUserRole() !== 'admin') {
    window.location.href = '/';
  }

  // Update UI for logged-in users
  updateAuthUI();
});

function updateAuthUI() {
  const loggedOutEls = document.querySelectorAll('.show-logged-out');
  const loggedInEls = document.querySelectorAll('.show-logged-in');
  const adminEls = document.querySelectorAll('.show-admin');
  
  if (isLoggedIn()) {
    loggedOutEls.forEach(el => el.style.display = 'none');
    loggedInEls.forEach(el => el.style.display = '');
    
    if (getUserRole() === 'admin') {
      adminEls.forEach(el => el.style.display = '');
    } else {
      adminEls.forEach(el => el.style.display = 'none');
    }
  } else {
    loggedOutEls.forEach(el => el.style.display = '');
    loggedInEls.forEach(el => el.style.display = 'none');
    adminEls.forEach(el => el.style.display = 'none');
  }
}

function handleLogout() {
  API.auth.logout().catch(console.error).finally(() => {
    removeToken();
    window.location.href = '/';
  });
}
