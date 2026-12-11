const { body } = require("express-validator");

const validationSchema = () => {
  return [
    body("title")
      .notEmpty()
      .withMessage("please write title")
      .isLength({ min: 3 })
      .withMessage("please write min 3 digits"),
    body("price").notEmpty().withMessage("please write price"),
  ];
};

module.exports = { validationSchema };
