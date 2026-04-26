const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rollNumber: { type: String, required: true },
  year: { type: String, required: true },
  degree: { type: String, required: true },
  email: { type: String, required: true },
  aboutProject: { type: String, required: true },
  hobbies: { type: String },
  certificate: { type: String },
  internship: { type: String },
  aboutYourAim: { type: String },
  image: { type: String }, // filename string
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Member', memberSchema);
