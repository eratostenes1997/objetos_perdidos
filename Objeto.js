const mongoose = require("mongoose");

const objetoSchema = new mongoose.Schema({
  descripcion: String,
  lugar: String,
  fecha: String
});

module.exports = mongoose.model("Objeto", objetoSchema);