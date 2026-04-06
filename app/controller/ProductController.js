const ProductModel = require("../models/productModel");
const StatusCodes = require("../utils/httpStatusCodes");

class ProductController {
  async createProduct(req, res) {
    try {
      const product = await ProductModel.create(req.body);

      res.status(201).json({
        success: true,
        message: "Product created",
        data: product,
      });
    } catch (error) {
      if (error.code === 11000) {
        return res.status(400).json({
          success: false,
          message: "Product name already exists",
        });
      }

      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getProducts(req, res) {
    try {
      const data = await ProductModel.find({ isDeleted: false });

      res.json({
        total: data.length,
        data,
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async getProductById(req, res) {
    try {
      const product = await ProductModel.findById(req.params.id);

      if (!product) {
        return res.status(404).json({ message: "Not found" });
      }

      res.status(200).json(product);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  }

  async updateProduct(req, res) {
    try {
      const product = await ProductModel.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true },
      );

      res.json(product);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  async deleteProduct(req, res) {
    await ProductModel.findByIdAndUpdate(req.params.id, {
      isDeleted: true,
    });

    res.json({ message: "Product soft deleted" });
  }
}

module.exports = new ProductController();
