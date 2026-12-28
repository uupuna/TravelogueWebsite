const express = require('express');
const router = express.Router();
const Place = require('../models/place');
const catchAsync = require('../utils/catchAsync');
const mongoose = require('mongoose');
const requireAuth = require('../middleware/requireAuth');

router.get('/', catchAsync(async (req, res) => {
    const places = await Place.find({});
    res.json(places);
}));

router.post('/', requireAuth, catchAsync(async (req, res) => {
    const { title, location, description, imageUrl, longitude, latitude } = req.body || {};

    if (typeof title !== 'string' || !title.trim() ||
        typeof location !== 'string' || !location.trim() ||
        typeof description !== 'string' || !description.trim()) {
        return res.status(400).json({ error: 'Title, location and description are required.'});
    }

    if (imageUrl && (typeof imageUrl !== 'string' ||
        !(imageUrl.startsWith('http://') || imageUrl.startsWith('https://')))) {
        return res.status(400).json({ error: 'Image URL must start with http:// or https://.'});
    }

    let coordinates = [0, 0];
    if (longitude !== undefined || latitude !== undefined) {
        if (typeof longitude !== 'number' || typeof latitude !== 'number' ||
            longitude < -180 || longitude > 180 ||
            latitude < -90 || latitude > 90) {
            return res.status(400).json({ error: 'Longitude and latitude must be valid numbers.' });
        }
        coordinates = [longitude, latitude];
    }

    const place = new Place({
        title: title.trim(),
        location: location.trim(),
        description: description.trim(),
        images: [{
            url: imageUrl || 'https://picsum.photos/seed/travelogue/800/600',
            filename: 'place-image'
        }],
        geometry: { type: 'Point', coordinates },
        author: req.user.id
    });

    await place.save();
    res.status(201).json(place);
}))

router.get('/:id', catchAsync(async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(404).json({ error: 'Place not found'});
    }
    const place = await Place.findById(req.params.id);
    if (!place) {
        return res.status(404).json({ error: 'Place not found'});
    }
    res.json(place);
}));

router.put('/:id', requireAuth, catchAsync(async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(404).json({ error: 'Place not found' });
    }
    const place = await Place.findById(req.params.id);
    if (!place) {
        return res.status(404).json({ error: 'Place not found' });
    }
    if (!place.author || place.author.toString() !== req.user.id) {
        return res.status(403).json({ error: 'You can only edit your own places.' });
    }

    const { title, location, description, imageUrl } = req.body || {};
    if (typeof title !== 'string' || !title.trim() ||
        typeof location !== 'string' || !location.trim() ||
        typeof description !== 'string' || !description.trim()) {
        return res.status(400).json({ error: 'Title, location and description are required.' });
    }
    if (imageUrl && (typeof imageUrl !== 'string' ||
        !(imageUrl.startsWith('http://') || imageUrl.startsWith('https://')))) {
        return res.status(400).json({ error: 'Image URL must start with http:// or https://.' });
    }

    place.title = title.trim();
    place.location = location.trim();
    place.description = description.trim();
    if (imageUrl) {
        place.images = [{ url: imageUrl, filename: 'place-image' }];
    }
    await place.save();
    res.json(place);
}));

router.delete('/:id', requireAuth, catchAsync(async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(404).json({ error: 'Place not found' });
    }
    const place = await Place.findById(req.params.id);
    if (!place) {
        return res.status(404).json({ error: 'Place not found' });
    }
    if (!place.author || place.author.toString() !== req.user.id) {
        return res.status(403).json({ error: 'You can only delete your own places.' });
    }

    await place.deleteOne();
    res.json({ message: 'Place deleted.' });
}));

module.exports = router;