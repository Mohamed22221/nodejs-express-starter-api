const { validationResult } = require("express-validator");
let { courses } = require("../data/courses");
const httpStatusText = require("../utils/httpStatusText");
const appError = require("../utils/appError");
const sendResponse = require("../utils/responseHandler");

const getAllCourses = (req, res) => {
  sendResponse(res, 200, "courses fetched successfully", { courses });
};

const getCourse = (req, res, next) => {
  const course = courses.find((item) => item.id === +req.params.id);

  if (!course) {
    const error = appError.create("course not found", 404, httpStatusText.FAIL);
    return next(error);
  }

  sendResponse(res, 200, "course fetched successfully", { course });
};

const addCourse = (req, res, next) => {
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

  const course = {
    id: courses.length + 1,
    ...req.body,
  };

  courses.push(course);
  sendResponse(res, 201, "course added successfully", { course });
};

const updateCourse = (req, res, next) => {
  const id = +req.params.id;
  const course = courses.find((item) => item.id === id);

  if (!course) {
    const error = appError.create("course not found", 404, httpStatusText.FAIL);
    return next(error);
  }

  Object.assign(course, req.body);
  sendResponse(res, 200, "course updated successfully", { course });
};

const deleteCourse = (req, res, next) => {
  const id = +req.params.id;
  const course = courses.find((item) => item.id === id);

  if (!course) {
    const error = appError.create("course not found", 404, httpStatusText.FAIL);
    return next(error);
  }

  courses = courses.filter((item) => item.id !== id);
  sendResponse(res, 200, "course deleted successfully", null);
};

module.exports = {
  getAllCourses,
  getCourse,
  addCourse,
  updateCourse,
  deleteCourse,
};
