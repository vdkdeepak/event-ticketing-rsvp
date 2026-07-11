const API_BASE = 'http://127.0.0.1:5000/api';const adminLoginForm = document.getElementById('adminLoginForm');
const messageContainer = document.getElementById('message');
const loginBtn = document.getElementById('loginBtn');

adminLoginForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    messageContainer.innerText = '';
    loginBtn.disabled = true;
    loginBtn.innerText = 'Logging in...';

    const email = document.getElementById('adminEmail').value.trim();
    const password = document.getElementById('adminPassword').value.trim();

    try {
        const response = await fetch(`${API_BASE}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });

        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || 'Login failed');
        }

        if (data.role !== 'admin') {
            throw new Error('Access denied: Admin account required');
        }

        localStorage.setItem('adminToken', data.token);
        localStorage.setItem('adminName', data.name);
        localStorage.setItem('adminRole', data.role);
        
        messageContainer.style.color = 'green';
        messageContainer.innerText = '✅ Admin login successful! Redirecting...';

        setTimeout(() => {
            window.location.href = 'admin-dashboard.html';
        }, 1500);
    } catch (err) {
        messageContainer.style.color = 'red';
        messageContainer.innerText = '❌ ' + err.message;
        loginBtn.disabled = false;
        loginBtn.innerText = 'Login';
    }
});

window.addEventListener('load', () => {
    const adminToken = localStorage.getItem('adminToken');
    const adminRole = localStorage.getItem('adminRole');
    
    if (adminToken && adminRole === 'admin') {
        window.location.href = 'admin-dashboard.html';
    }
});
