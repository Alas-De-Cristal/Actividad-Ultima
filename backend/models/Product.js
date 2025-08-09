const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'El nombre del producto es obligatorio'],
    trim: true
  },
  category: {
    type: String,
    required: [true, 'La categoría es obligatoria'],
    trim: true
  },
  quantity: {
    type: Number,
    default: 0,
    min: [0, 'La cantidad no puede ser negativa']
  },
  price: {
    type: Number,
    default: 0,
    min: [0, 'El precio no puede ser negativo']
  },
  description: {
    type: String,
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index para búsquedas rápidas por nombre o categoría
productSchema.index({ name: 1, category: 1 });

module.exports = mongoose.model('Product', productSchema);
