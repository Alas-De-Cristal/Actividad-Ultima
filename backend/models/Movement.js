const mongoose = require('mongoose');

const movementSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: [true, 'El producto es obligatorio']
  },
  quantity: {
    type: Number,
    required: [true, 'La cantidad es obligatoria'],
    min: [1, 'La cantidad debe ser al menos 1']
  },
  type: {
    type: String,
    enum: ['entrada', 'salida'],
    required: [true, 'El tipo de movimiento es obligatorio']
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null // opcional, para saber quién hizo el movimiento
  },
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Movement', movementSchema);
