const API_BASE = 'http://localhost:5000/api';
const selectedEventTitle = localStorage.getItem('selectedEventTitle') || 'No Event Selected';
document.getElementById('eventName').innerText = selectedEventTitle;

const bookingForm = document.getElementById('bookingForm');
const successMessage = document.getElementById('successMessage');

bookingForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    successMessage.innerText = '';

    const eventId = localStorage.getItem('selectedEventId');
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const tickets = Number(document.getElementById('tickets').value) || 1;

    if (!eventId) {
        successMessage.style.color = 'red';
        successMessage.innerText = 'No event selected. Please choose an event first.';
        return;
    }

    try {
        const response = await fetch(`${API_BASE}/bookings`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ eventId, name, email, phone, tickets }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Booking failed');
        }

        const booking = await response.json();
        localStorage.setItem('currentBooking', JSON.stringify(booking));
        localStorage.setItem('currentBookingId', booking._id);
        localStorage.setItem('selectedEventTitle', selectedEventTitle);

        window.location.href = 'payment.html';
    } catch (err) {
        successMessage.style.color = 'red';
        successMessage.innerText = err.message;
    }
});