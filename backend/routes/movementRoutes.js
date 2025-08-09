const express = require('express');
const router = express.Router();
const Movement = require('../models/Movement');
const Product = require('../models/Product');
const User = require('../models/User');

// Obtener todos los movimientos (con filtros opcionales)
router.get('/', async (req, res) => {
  try {
    const { type, startDate, endDate } = req.query;
    let filter = {};

    if (type) filter.type = type;
    if (startDate && endDate) {
      filter.date = { $gte: new Date(startDate), $lte: new Date(endDate) };
    }

    const lista = await Movement.find(filter)
      .populate('product', 'name category')
      .populate('user', 'email')
      .sort({ date: -1 });

    res.json(lista);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Registrar un nuevo movimiento
router.post('/', async (req, res) => {
  try {
    const { product, quantity, type, user } = req.body;

    // Verificar que el producto exista
    const productoExistente = await Product.findById(product);
    if (!productoExistente) {
      return res.status(400).json({ error: 'Producto no encontrado' });
    }

    // Crear y guardar movimiento
    const movimiento = new Movement({ product, quantity, type, user });
    await movimiento.save();

    // Actualizar stock del producto automáticamente
    if (type === 'entrada') {
      productoExistente.quantity += quantity;
    } else if (type === 'salida') {
      if (productoExistente.quantity < quantity) {
        return res.status(400).json({ error: 'Stock insuficiente' });
      }
      productoExistente.quantity -= quantity;
    }
    await productoExistente.save();

    res.status(201).json(movimiento);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

module.exports = router;
