const express = require('express');
const router = express.Router();
const Place = require('../models/place');
const catchAsync = require('../utils/catchAsync');
const mongoose = require('mongoose');

router.get('/', catchAsync(async (req, res) => {
    const places = await Place.find({});
    res.json(places);
}));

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

module.exports = router;