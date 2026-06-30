const productService = require('../services/ProductService');

module.exports = {
  async create(req, res) {
    try {
      const product = await productService.createProduct(req.body);
      return res.status(201).json(product);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  },

  async getAll(req, res) {
    try {
      const result = await productService.getAllProducts(req);
      return res.json(result);
    } catch (error) {
      return res.status(500).json({ error: 'Erro interno no servidor.' });
    }
  },

  async getById(req, res) {
    try {
      const product = await productService.getProductById(req.params.id);
      return res.json(product);
    } catch (error) {
      return res.status(404).json({ error: error.message });
    }
  },

  async update(req, res) {
    try {
      const product = await productService.updateProduct(req.params.id, req.body);
      return res.json(product);
    } catch (error) {
      const status = error.message.includes('não encontrado') ? 404 : 400;
      return res.status(status).json({ error: error.message });
    }
  },

  async delete(req, res) {
    try {
      await productService.deleteProduct(req.params.id);
      return res.status(204).send(); 
    } catch (error) {
      return res.status(404).json({ error: error.message });
    }
  }
};