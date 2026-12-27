const express = require("express");
const router = express.Router();
const coursesController = require("../controllers/courses.controller");
const { validationSchema } = require("../middlewares/validationSchema");
const validateObjectId = require("../middlewares/validateObjectId");

router
  .route("/")
  .get(coursesController.getAllCourses)
  .post(validationSchema(), coursesController.addCourse);

router
  .route("/:id")
  .all(validateObjectId("id", "Invalid course ID"))
  .get(coursesController.getCourse)
  .patch(coursesController.updateCourse)
  .delete(coursesController.deleteCourse);

module.exports = router;
