const API_BASE = 'http://localhost:5000/api';
const registerForm = document.getElementById('registerForm');
const messageContainer = document.getElementById('message');

registerForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  messageContainer.innerText = '';

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();

  try {
    const response = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Registration failed');
    }

    localStorage.setItem('token', data.token);
    localStorage.setItem('userName', data.name);

    messageContainer.style.color = 'green';
    messageContainer.innerText = '✅ Registration successful! Redirecting...';

    setTimeout(() => {
      window.location.href = '../index.html';
    }, 1500);
  } catch (err) {
    messageContainer.style.color = 'red';
    messageContainer.innerText = err.message;
  }
});