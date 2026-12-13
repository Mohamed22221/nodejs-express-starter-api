const mongoose = require("mongoose");
const { validationResult } = require("express-validator");
const httpStatusText = require("../utils/httpStatusText");
const appError = require("../utils/appError");
const sendResponse = require("../utils/responseHandler");
const Course = require("../models/course.modal");

const getAllCourses = async (req, res) => {
  const courses = await Course.find();
  sendResponse(res, 200, "courses fetched successfully", { courses });
};

const getCourse = async (req, res, next) => {
  const courseId = req.params.id;

  if (!mongoose.isObjectIdOrHexString(courseId)) {
    return next(appError.create("Invalid course ID", 400, httpStatusText.FAIL));
  }
  const course = await Course.findById(courseId);

  if (!course) {
    const error = appError.create("course not found", 404, httpStatusText.FAIL);
    return next(error);
  }

  sendResponse(res, 200, "course fetched successfully", { course });
};

const addCourse = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const error = appError.create(
      "validation error",
      400,
      httpStatusText.FAIL,
      errors.array(),
    );
    return next(error);
  }

  const course = new Course(req.body);
  await course.save();
  sendResponse(res, 201, "course added successfully", { course });
};

const updateCourse = async (req, res, next) => {
  const courseId = req.params.id;

  if (!mongoose.isObjectIdOrHexString(courseId)) {
    return next(appError.create("Invalid course ID", 400, httpStatusText.FAIL));
  }
  const course = await Course.findByIdAndUpdate(
    courseId,
    { $set: req.body },
    { returnDocument: "after", runValidators: true },
  );
  if (!course) {
    const error = appError.create("course not found", 404, httpStatusText.FAIL);
    return next(error);
  }

  sendResponse(res, 200, "course updated successfully", { course });
};

const deleteCourse = async (req, res, next) => {
  const courseId = req.params.id;
  if (!mongoose.isObjectIdOrHexString(courseId)) {
    return next(appError.create("Invalid course ID", 400, httpStatusText.FAIL));
  }
  const course = await Course.findByIdAndDelete(courseId);

  if (!course) {
    const error = appError.create("course not found", 404, httpStatusText.FAIL);
    return next(error);
  }

  sendResponse(res, 200, "course deleted successfully", { course });
};

module.exports = {
  getAllCourses,
  getCourse,
  addCourse,
  updateCourse,
  deleteCourse,
};
