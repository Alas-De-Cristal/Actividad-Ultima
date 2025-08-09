const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Crear producto
router.post('/', async (req, res) => {
  try {
    const producto = new Product(req.body);
    await producto.save();
    res.status(201).json(producto);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Listar productos (con filtro y orden opcional)
router.get('/', async (req, res) => {
  try {
    const { category, sort } = req.query;
    let filter = {};
    if (category) filter.category = category;

    const lista = await Product.find(filter).sort(sort || 'name');
    res.json(lista);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Actualizar producto
router.put('/:id', async (req, res) => {
  try {
    const producto = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json(producto);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Eliminar producto
router.delete('/:id', async (req, res) => {
  try {
    const producto = await Product.findByIdAndDelete(req.params.id);
    if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json({ message: 'Producto eliminado correctamente' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;

