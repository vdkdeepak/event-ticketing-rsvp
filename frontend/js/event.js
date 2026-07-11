const API_BASE = 'http://localhost:5000/api';

const fallbackEvents = [
    {
        _id: 'music-1',
        title: 'Music Festival',
        venue: 'Hyderabad',
        date: 'July 15, 2026',
        price: 999,
        image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=700&q=80'
    },
    {
        _id: 'tech-1',
        title: 'Tech Conference',
        venue: 'Bangalore',
        date: 'August 20, 2026',
        price: 1499,
        image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=700&q=80'
    },
    {
        _id: 'sports-1',
        title: 'Sports Meet',
        venue: 'Chennai',
        date: 'September 10, 2026',
        price: 799,
        image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=700&q=80'
    }
];

function renderEvents(events) {
    const eventsGrid = document.getElementById('eventsGrid');

    if (!eventsGrid) {
        console.error('ERROR: #eventsGrid not found in event.html');
        return;
    }

    eventsGrid.innerHTML = '';

    events.forEach((event) => {
        let category = '🎉 Event';

        if (event.title?.toLowerCase().includes('music')) {
            category = '🎵 Music';
        } else if (event.title?.toLowerCase().includes('tech')) {
            category = '💻 Technology';
        } else if (event.title?.toLowerCase().includes('sport')) {
            category = '⚽ Sports';
        }

        eventsGrid.innerHTML += `
            <div class="card">
                <img
                    src="${event.image || fallbackEvents[0].image}"
                    alt="${event.title || 'Event'}"
                >

                <div class="card-content">
                    <span class="tag">${category}</span>

                    <h3>${event.title || 'Untitled Event'}</h3>

                    <p>
                        <i class="fa-solid fa-location-dot"></i>
                        ${event.venue || 'Venue not available'}
                    </p>

                    <p>
                        <i class="fa-solid fa-calendar"></i>
                        ${event.date || 'Date not available'}
                    </p>

                    <h4>₹${event.price ?? 0}</h4>

                    <button onclick="navigateToBooking(
                        '${event._id || ''}',
                        '${String(event.title || 'Event').replace(/'/g, "\\'")}'
                    )">
                        Book Now
                    </button>
                </div>
            </div>
        `;
    });
}

async function loadEvents() {
    try {
        console.log('Loading events from:', `${API_BASE}/events`);

        const response = await fetch(`${API_BASE}/events`);

        if (!response.ok) {
            throw new Error(`Server returned ${response.status}`);
        }

        const data = await response.json();

        console.log('Backend events:', data);

        const events = Array.isArray(data)
            ? data
            : Array.isArray(data.events)
                ? data.events
                : [];

        if (events.length > 0) {
            renderEvents(events);
        } else {
            console.warn('Backend returned no events. Showing fallback events.');
            renderEvents(fallbackEvents);
        }

    } catch (error) {
        console.error('Backend error:', error);
        console.warn('Showing fallback events instead.');
        renderEvents(fallbackEvents);
    }
}

function navigateToBooking(eventId, eventTitle) {
    localStorage.setItem('selectedEventId', eventId);
    localStorage.setItem('selectedEventTitle', eventTitle);

    window.location.href = 'booking.html';
}

document.addEventListener('DOMContentLoaded', () => {
    loadEvents();

    const searchInput = document.getElementById('search');

    searchInput?.addEventListener('input', function () {
        const query = this.value.toLowerCase().trim();

        const cards = document.querySelectorAll('#eventsGrid .card');

        cards.forEach((card) => {
            const title =
                card.querySelector('h3')?.innerText.toLowerCase() || '';

            card.style.display =
                title.includes(query) ? 'block' : 'none';
        });
    });
});