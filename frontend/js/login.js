const API_BASE = 'http://localhost:5000/api';
const loginForm = document.getElementById('loginForm');
const messageContainer = document.getElementById('message');

loginForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    messageContainer.innerText = '';

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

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

        localStorage.setItem('token', data.token);
        localStorage.setItem('userName', data.name);
        messageContainer.style.color = 'green';
        messageContainer.innerText = '✅ Login successful! Redirecting...';

        setTimeout(() => {
            window.location.href = '../index.html';
        }, 1500);
    } catch (err) {
        messageContainer.style.color = 'red';
        messageContainer.innerText = err.message;
    }
});