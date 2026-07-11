const API_BASE = 'http://localhost:5000/api';
const bookingData = JSON.parse(localStorage.getItem('currentBooking') || '{}');
const eventName = localStorage.getItem('selectedEventTitle') || bookingData?.event?.title || 'Event';
document.getElementById('eventName').innerText = eventName;
const statusElement = document.getElementById('status');

const payBtn = document.getElementById('payBtn');
payBtn.addEventListener('click', async function () {
    const bookingId = localStorage.getItem('currentBookingId');
    const method = document.querySelector('input[name="payment"]:checked')?.parentElement?.innerText.trim() || 'UPI';

    if (!bookingId) {
        statusElement.innerText = 'Booking not found. Please complete booking first.';
        statusElement.style.color = 'red';
        return;
    }

    statusElement.innerHTML = '⏳ Processing Payment...';

    try {
        const response = await fetch(`${API_BASE}/payments`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ bookingId, method }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Payment failed');
        }

        const payment = await response.json();
        localStorage.setItem('currentPayment', JSON.stringify(payment));

        setTimeout(() => {
            window.location.href = 'ticket.html';
        }, 1000);
    } catch (err) {
        statusElement.innerText = err.message;
        statusElement.style.color = 'red';
    }
});