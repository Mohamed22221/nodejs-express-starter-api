const express = require("express");
const router = express.Router();
const usersController = require("../controllers/users.controller");
// const { validationSchema } = require("../middlewares/validationSchema");
// const validateObjectId = require("../middlewares/validateObjectId");

router.route("/").get(usersController.getAllUsers);
router.route("/register").post(usersController.register);
router.route("/login").post(usersController.login);

module.exports = router;
