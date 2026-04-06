const express = require("express");
require("dotenv").config();
const ejs = require("ejs");

const app = express();

app.set("view engine", "ejs");
app.set("views", "./app/views");

const DataBaseConnection = require("./app/config/dbConnection");
DataBaseConnection();

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const productEjsRoute = require("./app/routes/EjsRoute");
app.use(productEjsRoute);

const ApiRoutes = require("./app/routes/ApiRoute");
app.use("/api", ApiRoutes);

// routes
// app.get("/", (req, res) => {
//   res.send("Welcome!");
// });

const port = 3010;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
