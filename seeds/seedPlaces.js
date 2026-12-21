const mongoose = require('mongoose');
const Place = require('../models/place');
require('dotenv').config();

async function seed() {
    await mongoose.connect(process.env.DB_URL);
    console.log('Database connected');

    await Place.deleteMany({});

    await Place.insertMany([
        {
            title: 'Banff',
            location: 'Alberta, Canada',
            description: 'Rocky Mountains and turquoise lakes.',
            images: [{ url: 'https://picsum.photos/seed/banff/800/600', filename: 'banff' }],
            geometry: { type: 'Point', coordinates: [-115.57, 51.18] }
        },
        {
            title: 'Kyoto',
            location: 'Kansai, Japan',
            description: 'Temples and quiet streets.',
            images: [{ url: 'https://picsum.photos/seed/kyoto/800/600', filename: 'kyoto' }],
            geometry: { type: 'Point', coordinates: [135.77, 35.01] }
        }
    ]);

    console.log('Seeded 2 places');
    await mongoose.connection.close();
}

seed().catch((err) => {
    console.error(err);
    process.exit(1);
});