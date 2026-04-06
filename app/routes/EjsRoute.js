const express = require("express");

const productEjsController = require("../controller/EjsController");

const Router = express.Router();

Router.get("/", productEjsController.home);
Router.get("/product/add", productEjsController.renderAddForm);
Router.post("/product/create", productEjsController.createProduct);
Router.get("/product/list", productEjsController.renderProductList);
Router.post("/product/restore-all", productEjsController.restoreAllProducts);
Router.get("/product/edit/:id", productEjsController.renderEditForm);
Router.post("/product/update/:id", productEjsController.updateProductFromForm);
Router.post("/product/delete/:id", productEjsController.deleteProduct);

module.exports = Router;
