const ProductModel = require("../models/productModel");

class productEjsController {
  async home(req, res) {
    res.render("homePage");
  }

  async renderAddForm(req, res) {
    res.render("addProduct");
  }

  async createProduct(req, res) {
    try {
      const { name, price, category, size, color, description } = req.body;

      const product = await ProductModel.create({
        name,
        price,
        category,
        size: size.split(",").map((s) => s.trim()),
        color: color.split(",").map((c) => c.trim()),
        description,
      });

      res.redirect("/product/list");
    } catch (error) {
      if (error.code === 11000) {
        return res.send("Product name already exists");
      }

      res.send(error.message);
    }
  }

  async renderProductList(req, res) {
    try {
      const products = await ProductModel.find({ isDeleted: false });

      res.render("product-list", {
        products: products,
      });
    } catch (error) {
      res.send(error.message);
    }
  }

  async restoreAllProducts(req, res) {
    try {
      await ProductModel.updateMany(
        { isDeleted: true },
        { $set: { isDeleted: false } },
      );

      res.redirect("/product/list");
    } catch (error) {
      res.send(error.message);
    }
  }

  async renderEditForm(req, res) {
    try {
      const product = await ProductModel.findById(req.params.id);

      if (!product) {
        return res.send("Product not found");
      }

      res.render("edit-product", { product });
    } catch (error) {
      res.send(error.message);
    }
  }

  async updateProductFromForm(req, res) {
    try {
      const { name, price, category, size, color, description } = req.body;

      const updatedProduct = await ProductModel.findByIdAndUpdate(
        req.params.id,
        {
          name,
          price,
          category,
          size: size.split(",").map((s) => s.trim()),
          color: color.split(",").map((c) => c.trim()),
          description,
        },
        {
          new: true,
          runValidators: true,
        },
      );

      res.redirect("/product/list");
    } catch (error) {
      if (error.code === 11000) {
        return res.send("Product name already exists");
      }

      res.send(error.message);
    }
  }

  async deleteProduct(req, res) {
    try {
      const id = req.params.id;

      await ProductModel.findByIdAndUpdate(id, {
        isDeleted: true,
      });

      res.redirect("/product/list");
    } catch (error) {
      res.send(error.message);
    }
  }
}

module.exports = new productEjsController();
