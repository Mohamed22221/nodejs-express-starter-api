const express = require("express");
const router = express.Router();
const coursesController = require("../controllers/courses.controller");
const { validationSchema } = require("../middlewares/validationSchema");
const validateObjectId = require("../middlewares/validateObjectId");
const verifyToken = require("../middlewares/verifyToken");
const allowedTo = require("../middlewares/allowedTo");
const USER_ROLES = require("../utils/userRoles");

router
  .route("/")
  .get(coursesController.getAllCourses)
  .post(verifyToken, validationSchema(), coursesController.addCourse);

router
  .route("/:id")
  .all(validateObjectId("id", "Invalid course ID"))
  .get(coursesController.getCourse)
  .patch(verifyToken, coursesController.updateCourse)
  .delete(
    verifyToken,
    allowedTo(USER_ROLES.ADMIN),
    coursesController.deleteCourse,
  );

module.exports = router;
