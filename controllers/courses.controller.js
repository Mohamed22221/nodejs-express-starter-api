const { validationResult } = require("express-validator");
const AppError = require("../utils/appError");
const sendResponse = require("../utils/responseHandler");
const Course = require("../models/course.modal");

const getAllCourses = async (req, res) => {
  const limit = Math.min(parseInt(req.query.limit) || 10, 20);
  const page = parseInt(req.query.page) || 1;
  const skip = (page - 1) * limit;

  const [courses, total] = await Promise.all([
    Course.find({}, { __v: false }).limit(limit).skip(skip),
    Course.countDocuments(),
  ]);

  sendResponse(
    res,
    200,
    {
      courses,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    },
    "courses fetched successfully",
  );
};
const getCourse = async (req, res, next) => {
  const course = await Course.findById(req.params.id);

  if (!course) {
    return next(new AppError("course not found", 404));
  }

  sendResponse(res, 200, { course }, "course fetched successfully");
};

const addCourse = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const data = Object.fromEntries(
      Object.entries(errors.mapped()).map(([field, error]) => [
        field,
        error.msg,
      ]),
    );
    return next(new AppError("validation error", 400, data));
  }

  const course = new Course(req.body);
  await course.save();
  sendResponse(res, 201, { course }, "course added successfully");
};

const updateCourse = async (req, res, next) => {
  const course = await Course.findByIdAndUpdate(
    req.params.id,
    { $set: req.body },
    { returnDocument: "after", runValidators: true },
  );
  if (!course) {
    return next(new AppError("course not found", 404));
  }

  sendResponse(res, 200, { course }, "course updated successfully");
};

const deleteCourse = async (req, res, next) => {
  const course = await Course.findByIdAndDelete(req.params.id);

  if (!course) {
    return next(new AppError("course not found", 404));
  }

  sendResponse(res, 200, { course }, "course deleted successfully");
};

module.exports = {
  getAllCourses,
  getCourse,
  addCourse,
  updateCourse,
  deleteCourse,
};
