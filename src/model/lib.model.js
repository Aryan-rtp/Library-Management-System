const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  ISBN: {
    type: String,
    required: true,
    unique: true
  },

  author: {
    type: String,
    required: true
  },

  totalCopies: {
    type: Number,
    required: true,
    min: [1, "Total copies must be a positive number"]
  },

  genre: {
    type: String,
    required: true,
    trim: true
  },

  publisher: {
    type: String,
    required: true,
    trim: true
  },

  status: {
    type: String,
    enum: ["Available", "Issued", "Out of Stock"],
    default: "Available"
  }
});

const model = mongoose.model("Book", schema);

module.exports = model;