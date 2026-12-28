require('dotenv').config();
const mongoose = require('mongoose');
const Place = require('../models/place');

const imagesByTitle = {
  Banff: 'https://commons.wikimedia.org/wiki/Special:FilePath/Banff_from_Sulphur_Mountain_2020.jpg?width=1200',
  Kyoto: 'https://commons.wikimedia.org/wiki/Special:FilePath/Yasaka_no_T%C5%8D_20211123-1.jpg?width=1200',
  'Lake Louise': 'https://commons.wikimedia.org/wiki/Special:FilePath/Sunrise_Reflections_-_Lake_Louise,_Alberta,_Canada.jpg?width=1200',
  'Moraine Lake': 'https://commons.wikimedia.org/wiki/Special:FilePath/Moraine_Lake_17092005.jpg?width=1200',
  'Peyto Lake': 'https://commons.wikimedia.org/wiki/Special:FilePath/Peyto_Lake-Banff_NP-Canada.jpg?width=1200',
};

async function updateImages() {
  await mongoose.connect(process.env.DB_URL);
  for (const [title, url] of Object.entries(imagesByTitle)) {
    const result = await Place.updateOne(
      { title },
      { images: [{ url, filename: 'wikimedia-commons' }] }
    );
    console.log(title, 'matched:', result.matchedCount, 'modified:', result.modifiedCount);
  }
  await mongoose.disconnect();
}

updateImages();