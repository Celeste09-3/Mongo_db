const mongoose = require('mongoose');

const usuarioSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  edad: {
    type: Number,
    required: true,
    min: 0
  },
  ciudad: {
    type: String,
    required: true,
    trim: true
  },
  fechaRegistro: {
    type: Date,
    default: Date.now
  },
  profesion: {
    type: String,
    trim: true
  }
}, {
  collection: 'usuarios' 
});

module.exports = mongoose.model('Usuario', usuarioSchema);