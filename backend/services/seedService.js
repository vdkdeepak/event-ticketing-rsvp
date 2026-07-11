const Event = require('../models/Event');

const defaultEvents = [
    {
        title: 'Music Festival',
        description: 'Experience an amazing live music festival with top artists and unforgettable performances.',
        venue: 'Hyderabad',
        date: new Date('2026-07-15T18:00:00'),
        price: 999,
        image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=700&q=80'
    },
    {
        title: 'Tech Conference',
        description: 'Join technology experts, developers, and innovators for an exciting technology conference.',
        venue: 'Bangalore',
        date: new Date('2026-08-20T10:00:00'),
        price: 1499,
        image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=700&q=80'
    },
    {
        title: 'Sports Meet',
        description: 'Enjoy an energetic sports event featuring exciting competitions and activities.',
        venue: 'Chennai',
        date: new Date('2026-09-10T09:00:00'),
        price: 799,
        image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=700&q=80'
    },
    {
        title: 'AI & Machine Learning Summit',
        description: 'Explore cutting-edge AI and machine learning technologies with industry experts and researchers.',
        venue: 'Mumbai',
        date: new Date('2026-07-28T09:00:00'),
        price: 1799,
        image: 'https://images.unsplash.com/photo-1677442d019cecf8d00f32a87b507fb04eb548b28?auto=format&fit=crop&w=700&q=80'
    },
    {
        title: 'Startup Networking Meetup',
        description: 'Connect with founders, investors, and entrepreneurs in the startup ecosystem.',
        venue: 'Delhi',
        date: new Date('2026-08-05T18:00:00'),
        price: 499,
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=700&q=80'
    },
    {
        title: 'Food & Cultural Festival',
        description: 'Celebrate diverse cuisines and cultures with food, music, and entertainment.',
        venue: 'Goa',
        date: new Date('2026-08-25T17:00:00'),
        price: 599,
        image: 'https://images.unsplash.com/photo-1555939594-58d7cb561e1f?auto=format&fit=crop&w=700&q=80'
    },
    {
        title: 'Web Development Workshop',
        description: 'Learn modern web development technologies and best practices from industry professionals.',
        venue: 'Pune',
        date: new Date('2026-09-02T10:00:00'),
        price: 1299,
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=700&q=80'
    },
    {
        title: 'Photography Workshop',
        description: 'Master photography techniques and composition with renowned photographers.',
        venue: 'Kolkata',
        date: new Date('2026-09-15T08:00:00'),
        price: 899,
        image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=700&q=80'
    },
    {
        title: 'Business Leadership Conference',
        description: 'Learn leadership strategies and business insights from successful executives.',
        venue: 'Hyderabad',
        date: new Date('2026-09-22T09:00:00'),
        price: 1999,
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=700&q=80'
    },
    {
        title: 'Gaming Championship',
        description: 'Compete in the ultimate gaming tournament with prize pool and recognition.',
        venue: 'Bangalore',
        date: new Date('2026-10-01T16:00:00'),
        price: 799,
        image: 'https://images.unsplash.com/photo-1538481143235-56f27cea8c1f?auto=format&fit=crop&w=700&q=80'
    },
    {
        title: 'College Tech Fest',
        description: 'Experience the excitement of college tech fest with competitions and exhibitions.',
        venue: 'Chennai',
        date: new Date('2026-10-10T09:00:00'),
        price: 299,
        image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=700&q=80'
    },
    {
        title: 'Stand-up Comedy Night',
        description: 'Laugh out loud with top comedians performing live on stage.',
        venue: 'Mumbai',
        date: new Date('2026-10-18T20:00:00'),
        price: 649,
        image: 'https://images.unsplash.com/photo-1493514789560-586cb221d7f7?auto=format&fit=crop&w=700&q=80'
    }
];

const getFallbackEvents = () => defaultEvents;

const seedDefaultEvents = async () => {
    try {
        for (const eventData of defaultEvents) {
            await Event.updateOne(
                { title: eventData.title },
                { $set: eventData },
                { upsert: true }
            );
        }

        const eventCount = await Event.countDocuments();
        console.log(`Events seeded/updated in MongoDB (Total: ${eventCount}).`);
    } catch (error) {
        console.error('Error seeding default events:', error.message);
        throw error;
    }
};

module.exports = seedDefaultEvents;
module.exports.getFallbackEvents = getFallbackEvents;