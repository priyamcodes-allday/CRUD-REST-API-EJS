require("dotenv").config();
const mongoose = require("mongoose");
const dns = require("dns");
dns.setServers(["1.1.1.1"]);

const DataBaseConnection = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("Data Connection Successful");
  } catch (err) {
    console.log(err);
  }
};

module.exports = DataBaseConnection;
