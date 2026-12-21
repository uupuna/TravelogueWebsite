const express = require('express');
const router = express.Router();
const Place = require('../models/place');
const catchAsync = require('../utils/catchAsync');

router.get('/', catchAsync(async (req, res) => {
    const places = await Place.find({});
    res.json(places);
}));

router.get('/:id', catchAsync(async (req, res) => {
    const place = await Place.findById(req.params.id);
    if (!place) {
        return res.status(404).json({ error: 'Place not found'});
    }
    res.json(place);
}));

module.exports = router;