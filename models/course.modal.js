const mongoose = require("mongoose");
const validator = require("validator");

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "course title is required"],
      trim: true,
      validate: {
        validator: (value) => validator.isLength(value, { min: 3, max: 100 }),
        message: "course title must be between 3 and 100 characters",
      },
    },
    price: {
      type: Number,
      required: [true, "course price is required"],
      validate: {
        validator: (value) =>
          validator.isFloat(String(value), { min: 10, max: 10000 }),
        message: "course price must be a valid number between 10 and 10000",
      },
    },
  },
  { strict: "throw" },
);

module.exports = mongoose.model("Course", courseSchema);
