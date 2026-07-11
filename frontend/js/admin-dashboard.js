const API_BASE = 'http://localhost:5000/api';
let currentEventId = null;
let currentMessageId = null;

const getAdminToken = () => localStorage.getItem('adminToken');
const getAdminRole = () => localStorage.getItem('adminRole');

const authHeaders = () => ({
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${getAdminToken()}`,
});

const showAlert = (message, type = 'success') => {
    const alertBox = document.getElementById('alertBox');
    const alertMessage = document.getElementById('alertMessage');
    alertBox.className = `alert alert-${type} show`;
    alertMessage.textContent = message;
    setTimeout(() => {
        alertBox.classList.remove('show');
    }, 3000);
};

const verifyAdminAccess = () => {
    const token = getAdminToken();
    const role = getAdminRole();
    
    if (!token || role !== 'admin') {
        window.location.href = 'admin-login.html';
        return false;
    }
    return true;
};

window.addEventListener('load', () => {
    if (!verifyAdminAccess()) return;
    initializeDashboard();
});

const initializeDashboard = async () => {
    setupNavigation();
    loadDashboard();
    setupEventListeners();
};

const setupNavigation = () => {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            navigateToPage(page);
            
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    document.getElementById('logoutBtn').addEventListener('click', logout);
};

const navigateToPage = (page) => {
    document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
    document.getElementById(`${page}-page`).style.display = 'block';

    if (page === 'dashboard') loadDashboard();
    else if (page === 'events') loadEvents();
    else if (page === 'bookings') loadBookings();
    else if (page === 'users') loadUsers();
    else if (page === 'payments') loadPayments();
    else if (page === 'messages') loadMessages();
};

const logout = () => {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminName');
        localStorage.removeItem('adminRole');
        window.location.href = 'admin-login.html';
    }
};

const loadDashboard = async () => {
    try {
        const response = await fetch(`${API_BASE}/admin/dashboard`, {
            headers: authHeaders(),
        });

        if (!response.ok) {
            if (response.status === 401 || response.status === 403) {
                verifyAdminAccess();
                return;
            }
            throw new Error('Failed to load dashboard');
        }

        const data = await response.json();
        document.getElementById('totalEvents').textContent = data.totalEvents || 0;
        document.getElementById('totalBookings').textContent = data.totalBookings || 0;
        document.getElementById('totalUsers').textContent = data.totalUsers || 0;
        document.getElementById('totalRevenue').textContent = `₹${(data.totalRevenue || 0).toLocaleString('en-IN')}`;
        document.getElementById('totalPayments').textContent = data.totalPayments || 0;
        document.getElementById('totalMessages').textContent = data.totalMessages || 0;
    } catch (err) {
        showAlert('Error loading dashboard: ' + err.message, 'danger');
    }
};

const loadEvents = async () => {
    try {
        const container = document.getElementById('eventsTableContainer');
        container.innerHTML = '<div class="loading">Loading events...</div>';

        const response = await fetch(`${API_BASE}/admin/events`, {
            headers: authHeaders(),
        });

        if (!response.ok) throw new Error('Failed to load events');

        const events = await response.json();
        renderEventsTable(events);
    } catch (err) {
        showAlert('Error loading events: ' + err.message, 'danger');
    }
};

const renderEventsTable = (events) => {
    const container = document.getElementById('eventsTableContainer');
    
    if (!events || events.length === 0) {
        container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📭</div><div class="empty-state-text">No events found</div></div>';
        return;
    }

    let html = `
        <table>
            <thead>
                <tr>
                    <th>Title</th>
                    <th>Venue</th>
                    <th>Date</th>
                    <th>Price</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
    `;

    events.forEach(event => {
        html += `
            <tr>
                <td>${event.title}</td>
                <td>${event.venue}</td>
                <td>${event.date}</td>
                <td>₹${event.price}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-sm btn-secondary" onclick="editEvent('${event._id}')">
                            <i class="fa-solid fa-edit"></i> Edit
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="deleteEvent('${event._id}')">
                            <i class="fa-solid fa-trash"></i> Delete
                        </button>
                    </div>
                </td>
            </tr>
        `;
    });

    html += `</tbody></table>`;
    container.innerHTML = html;
};

const setupEventListeners = () => {
    document.getElementById('addEventBtn')?.addEventListener('click', openAddEventModal);
    
    document.getElementById('eventForm')?.addEventListener('submit', saveEvent);
    
    document.getElementById('eventsSearchInput')?.addEventListener('input', async (e) => {
        if (e.target.value.trim()) {
            searchEvents(e.target.value);
        } else {
            loadEvents();
        }
    });

    document.getElementById('bookingsSearchInput')?.addEventListener('input', async (e) => {
        if (e.target.value.trim()) {
            searchBookings(e.target.value);
        } else {
            loadBookings();
        }
    });

    document.getElementById('usersSearchInput')?.addEventListener('input', async (e) => {
        if (e.target.value.trim()) {
            searchUsers(e.target.value);
        } else {
            loadUsers();
        }
    });

    document.getElementById('paymentsSearchInput')?.addEventListener('input', async (e) => {
        if (e.target.value.trim()) {
            searchPayments(e.target.value);
        } else {
            loadPayments();
        }
    });

    document.getElementById('messagesSearchInput')?.addEventListener('input', async (e) => {
        if (e.target.value.trim()) {
            searchMessages(e.target.value);
        } else {
            loadMessages();
        }
    });
};

const openAddEventModal = () => {
    currentEventId = null;
    document.getElementById('eventModalTitle').textContent = 'Add Event';
    document.getElementById('eventForm').reset();
    document.getElementById('eventModal').classList.add('show');
};

const closeEventModal = () => {
    document.getElementById('eventModal').classList.remove('show');
    currentEventId = null;
};

const editEvent = async (id) => {
    try {
        const response = await fetch(`${API_BASE}/events/${id}`);
        if (!response.ok) throw new Error('Failed to load event');

        const event = await response.json();
        currentEventId = event._id;
        
        document.getElementById('eventModalTitle').textContent = 'Edit Event';
        document.getElementById('eventTitle').value = event.title;
        document.getElementById('eventDescription').value = event.description || '';
        document.getElementById('eventVenue').value = event.venue;
        document.getElementById('eventDate').value = event.date;
        document.getElementById('eventPrice').value = event.price;
        document.getElementById('eventImage').value = event.image;
        
        document.getElementById('eventModal').classList.add('show');
    } catch (err) {
        showAlert('Error loading event: ' + err.message, 'danger');
    }
};

const saveEvent = async (e) => {
    e.preventDefault();

    const eventData = {
        title: document.getElementById('eventTitle').value,
        description: document.getElementById('eventDescription').value,
        venue: document.getElementById('eventVenue').value,
        date: document.getElementById('eventDate').value,
        price: parseFloat(document.getElementById('eventPrice').value),
        image: document.getElementById('eventImage').value,
    };

    try {
        const url = currentEventId 
            ? `${API_BASE}/admin/events/${currentEventId}`
            : `${API_BASE}/admin/events`;
        
        const method = currentEventId ? 'PUT' : 'POST';

        const response = await fetch(url, {
            method,
            headers: authHeaders(),
            body: JSON.stringify(eventData),
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to save event');
        }

        showAlert(currentEventId ? 'Event updated successfully' : 'Event created successfully', 'success');
        closeEventModal();
        loadEvents();
    } catch (err) {
        showAlert('Error saving event: ' + err.message, 'danger');
    }
};

const deleteEvent = async (id) => {
    if (!confirm('Are you sure you want to delete this event? This action cannot be undone.')) return;

    try {
        const response = await fetch(`${API_BASE}/admin/events/${id}`, {
            method: 'DELETE',
            headers: authHeaders(),
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to delete event');
        }

        showAlert('Event deleted successfully', 'success');
        loadEvents();
    } catch (err) {
        showAlert('Error deleting event: ' + err.message, 'danger');
    }
};

const searchEvents = async (query) => {
    try {
        const response = await fetch(`${API_BASE}/admin/events/search?query=${encodeURIComponent(query)}`, {
            headers: authHeaders(),
        });

        if (!response.ok) throw new Error('Failed to search events');

        const events = await response.json();
        renderEventsTable(events);
    } catch (err) {
        showAlert('Error searching events: ' + err.message, 'danger');
    }
};

const loadBookings = async () => {
    try {
        const container = document.getElementById('bookingsTableContainer');
        container.innerHTML = '<div class="loading">Loading bookings...</div>';

        const response = await fetch(`${API_BASE}/admin/bookings`, {
            headers: authHeaders(),
        });

        if (!response.ok) throw new Error('Failed to load bookings');

        const bookings = await response.json();
        renderBookingsTable(bookings);
    } catch (err) {
        showAlert('Error loading bookings: ' + err.message, 'danger');
    }
};

const renderBookingsTable = (bookings) => {
    const container = document.getElementById('bookingsTableContainer');
    
    if (!bookings || bookings.length === 0) {
        container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📭</div><div class="empty-state-text">No bookings found</div></div>';
        return;
    }

    let html = `
        <table>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Event</th>
                    <th>Tickets</th>
                    <th>Total Price</th>
                    <th>Status</th>
                    <th>Date</th>
                </tr>
            </thead>
            <tbody>
    `;

    bookings.forEach(booking => {
        const statusBadge = booking.status === 'confirmed' 
            ? `<span class="badge badge-success">${booking.status}</span>`
            : `<span class="badge badge-pending">${booking.status}</span>`;
        
        html += `
            <tr>
                <td>${booking.name}</td>
                <td>${booking.email}</td>
                <td>${booking.event?.title || 'N/A'}</td>
                <td>${booking.tickets}</td>
                <td>₹${booking.totalPrice}</td>
                <td>${statusBadge}</td>
                <td>${new Date(booking.createdAt).toLocaleDateString()}</td>
            </tr>
        `;
    });

    html += `</tbody></table>`;
    container.innerHTML = html;
};

const searchBookings = async (query) => {
    try {
        const response = await fetch(`${API_BASE}/admin/bookings/search?query=${encodeURIComponent(query)}`, {
            headers: authHeaders(),
        });

        if (!response.ok) throw new Error('Failed to search bookings');

        const bookings = await response.json();
        renderBookingsTable(bookings);
    } catch (err) {
        showAlert('Error searching bookings: ' + err.message, 'danger');
    }
};

const loadUsers = async () => {
    try {
        const container = document.getElementById('usersTableContainer');
        container.innerHTML = '<div class="loading">Loading users...</div>';

        const response = await fetch(`${API_BASE}/admin/users`, {
            headers: authHeaders(),
        });

        if (!response.ok) throw new Error('Failed to load users');

        const users = await response.json();
        renderUsersTable(users);
    } catch (err) {
        showAlert('Error loading users: ' + err.message, 'danger');
    }
};

const renderUsersTable = (users) => {
    const container = document.getElementById('usersTableContainer');
    
    if (!users || users.length === 0) {
        container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📭</div><div class="empty-state-text">No users found</div></div>';
        return;
    }

    let html = `
        <table>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Joined</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
    `;

    users.forEach(user => {
        const roleBadge = user.role === 'admin'
            ? `<span class="badge badge-admin">Admin</span>`
            : `<span class="badge badge-user">User</span>`;
        
        html += `
            <tr>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${roleBadge}</td>
                <td>${new Date(user.createdAt).toLocaleDateString()}</td>
                <td>
                    <button class="btn btn-sm btn-danger" onclick="deleteUser('${user._id}')">
                        <i class="fa-solid fa-trash"></i> Delete
                    </button>
                </td>
            </tr>
        `;
    });

    html += `</tbody></table>`;
    container.innerHTML = html;
};

const searchUsers = async (query) => {
    try {
        const response = await fetch(`${API_BASE}/admin/users/search?query=${encodeURIComponent(query)}`, {
            headers: authHeaders(),
        });

        if (!response.ok) throw new Error('Failed to search users');

        const users = await response.json();
        renderUsersTable(users);
    } catch (err) {
        showAlert('Error searching users: ' + err.message, 'danger');
    }
};

const deleteUser = async (id) => {
    if (!confirm('Are you sure you want to delete this user? This action cannot be undone.')) return;

    try {
        const response = await fetch(`${API_BASE}/admin/users/${id}`, {
            method: 'DELETE',
            headers: authHeaders(),
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to delete user');
        }

        showAlert('User deleted successfully', 'success');
        loadUsers();
    } catch (err) {
        showAlert('Error deleting user: ' + err.message, 'danger');
    }
};

const loadPayments = async () => {
    try {
        const container = document.getElementById('paymentsTableContainer');
        container.innerHTML = '<div class="loading">Loading payments...</div>';

        const response = await fetch(`${API_BASE}/admin/payments`, {
            headers: authHeaders(),
        });

        if (!response.ok) throw new Error('Failed to load payments');

        const payments = await response.json();
        renderPaymentsTable(payments);
    } catch (err) {
        showAlert('Error loading payments: ' + err.message, 'danger');
    }
};

const renderPaymentsTable = (payments) => {
    const container = document.getElementById('paymentsTableContainer');
    
    if (!payments || payments.length === 0) {
        container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📭</div><div class="empty-state-text">No payments found</div></div>';
        return;
    }

    let html = `
        <table>
            <thead>
                <tr>
                    <th>Transaction ID</th>
                    <th>Amount</th>
                    <th>Method</th>
                    <th>Status</th>
                    <th>Customer</th>
                    <th>Date</th>
                </tr>
            </thead>
            <tbody>
    `;

    payments.forEach(payment => {
        const statusBadge = payment.status === 'success'
            ? `<span class="badge badge-success">${payment.status}</span>`
            : `<span class="badge badge-pending">${payment.status}</span>`;
        
        html += `
            <tr>
                <td>${payment.transactionId}</td>
                <td>₹${payment.amount}</td>
                <td>${payment.method}</td>
                <td>${statusBadge}</td>
                <td>${payment.booking?.name || 'N/A'}</td>
                <td>${new Date(payment.createdAt).toLocaleDateString()}</td>
            </tr>
        `;
    });

    html += `</tbody></table>`;
    container.innerHTML = html;
};

const searchPayments = async (query) => {
    try {
        const response = await fetch(`${API_BASE}/admin/payments/search?query=${encodeURIComponent(query)}`, {
            headers: authHeaders(),
        });

        if (!response.ok) throw new Error('Failed to search payments');

        const payments = await response.json();
        renderPaymentsTable(payments);
    } catch (err) {
        showAlert('Error searching payments: ' + err.message, 'danger');
    }
};

const loadMessages = async () => {
    try {
        const container = document.getElementById('messagesTableContainer');
        container.innerHTML = '<div class="loading">Loading messages...</div>';

        const response = await fetch(`${API_BASE}/admin/messages`, {
            headers: authHeaders(),
        });

        if (!response.ok) throw new Error('Failed to load messages');

        const messages = await response.json();
        renderMessagesTable(messages);
    } catch (err) {
        showAlert('Error loading messages: ' + err.message, 'danger');
    }
};

const renderMessagesTable = (messages) => {
    const container = document.getElementById('messagesTableContainer');
    
    if (!messages || messages.length === 0) {
        container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📭</div><div class="empty-state-text">No messages found</div></div>';
        return;
    }

    let html = `
        <table>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Message Preview</th>
                    <th>Date</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
    `;

    messages.forEach(message => {
        const preview = message.message.substring(0, 50) + (message.message.length > 50 ? '...' : '');
        
        html += `
            <tr>
                <td>${message.name}</td>
                <td>${message.email}</td>
                <td>${preview}</td>
                <td>${new Date(message.createdAt).toLocaleDateString()}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-sm btn-secondary" onclick="viewMessage('${message._id}')">
                            <i class="fa-solid fa-eye"></i> View
                        </button>
                    </div>
                </td>
            </tr>
        `;
    });

    html += `</tbody></table>`;
    container.innerHTML = html;
};

const searchMessages = async (query) => {
    try {
        const response = await fetch(`${API_BASE}/admin/messages/search?query=${encodeURIComponent(query)}`, {
            headers: authHeaders(),
        });

        if (!response.ok) throw new Error('Failed to search messages');

        const messages = await response.json();
        renderMessagesTable(messages);
    } catch (err) {
        showAlert('Error searching messages: ' + err.message, 'danger');
    }
};

const viewMessage = async (id) => {
    try {
        currentMessageId = id;
        const response = await fetch(`${API_BASE}/admin/messages`, {
            headers: authHeaders(),
        });

        if (!response.ok) throw new Error('Failed to load messages');

        const messages = await response.json();
        const message = messages.find(m => m._id === id);
        
        if (!message) throw new Error('Message not found');

        document.getElementById('messageName').textContent = message.name;
        document.getElementById('messageEmail').textContent = message.email;
        document.getElementById('messageText').textContent = message.message;
        document.getElementById('messageDate').textContent = new Date(message.createdAt).toLocaleString();
        
        document.getElementById('deleteMessageBtn').onclick = () => deleteMessage(id);
        document.getElementById('messageModal').classList.add('show');
    } catch (err) {
        showAlert('Error loading message: ' + err.message, 'danger');
    }
};

const closeMessageModal = () => {
    document.getElementById('messageModal').classList.remove('show');
    currentMessageId = null;
};

const deleteMessage = async (id) => {
    if (!confirm('Are you sure you want to delete this message?')) return;

    try {
        const response = await fetch(`${API_BASE}/admin/messages/${id}`, {
            method: 'DELETE',
            headers: authHeaders(),
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to delete message');
        }

        showAlert('Message deleted successfully', 'success');
        closeMessageModal();
        loadMessages();
    } catch (err) {
        showAlert('Error deleting message: ' + err.message, 'danger');
    }
};

document.addEventListener('click', (e) => {
    const eventModal = document.getElementById('eventModal');
    const messageModal = document.getElementById('messageModal');
    
    if (e.target === eventModal) closeEventModal();
    if (e.target === messageModal) closeMessageModal();
});
