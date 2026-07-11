const booking = JSON.parse(localStorage.getItem('currentBooking') || '{}');
const payment = JSON.parse(localStorage.getItem('currentPayment') || '{}');

const ticketId = payment.transactionId || `EVT-${Math.floor(Math.random() * 1000000)}`;
const name = booking.name || 'N/A';
const eventName = booking.event?.title || localStorage.getItem('selectedEventTitle') || 'N/A';
const email = booking.email || 'N/A';
const phone = booking.phone || 'N/A';

if (!booking || !booking._id) {
    document.body.innerHTML = '<div style="padding:40px; color:#fff; text-align:center; font-family:Arial, sans-serif;"><h1>No ticket available</h1><p>Please start a new booking from the events page.</p></div>';
} else {
    document.getElementById('ticketId').innerText = ticketId;
    document.getElementById('name').innerText = name;
    document.getElementById('event').innerText = eventName;
    document.getElementById('email').innerText = email;
    document.getElementById('phone').innerText = phone;
}
