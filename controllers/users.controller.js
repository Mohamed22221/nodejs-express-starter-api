const fs = require("fs/promises");
const AppError = require("../utils/appError");
const sendResponse = require("../utils/responseHandler");
const User = require("../models/users.modal");
const genrateJWT = require("../utils/genrateJWT");

const getAllUsers = async (req, res) => {
  const limit = Math.min(parseInt(req.query.limit) || 10, 20);
  const page = parseInt(req.query.page) || 1;
  const skip = (page - 1) * limit;

  const [users, total] = await Promise.all([
    User.find({}, { __v: false, password: false }).limit(limit).skip(skip),
    User.countDocuments(),
  ]);

  sendResponse(
    res,
    200,
    {
      users,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    },
    "users fetched successfully",
  );
};

const register = async (req, res, next) => {
  const cleanupFile = async () => {
    if (req.file) {
      await fs.unlink(req.file.path).catch(() => {});
    }
  };

  try {
    const email = req.body.email?.trim().toLowerCase();

    if (email) {
      const existsUser = await User.findOne({ email });
      if (existsUser) {
        await cleanupFile();
        return next(new AppError("user already exists", 409));
      }
    }

    const userData = { ...req.body };
    if (req.file) {
      userData.avatar = `uploads/${req.file.filename}`;
    }

    const user = new User(userData);
    const token = await genrateJWT({
      id: user._id.toString(),
      email: user.email,
      role: user.role,
    });
    user.token = token;
    await user.save();

    const { __v, password, ...safeUser } = user.toObject();
    sendResponse(res, 201, { user: safeUser }, "user registered successfully");
  } catch (err) {
    await cleanupFile();
    return next(err);
  }
};

const login = async (req, res, next) => {
  const email = req.body.email.trim().toLowerCase();
  const loginPassword = req.body.password;
  if (!email || !loginPassword) {
    return next(new AppError("please provide email and password", 400));
  }
  const user = await User.findOne({ email });
  if (!user) {
    return next(new AppError("Invalid email or password", 401));
  }

  const isPasswordValid = await user.comparePassword(loginPassword);
  if (!isPasswordValid) {
    return next(new AppError("Invalid email or password", 401));
  }

  const token = await genrateJWT({
    id: user._id.toString(),
    email: user.email,
    role: user.role,
  });
  user.token = token;
  await user.save();

  const { __v, password, ...safeUser } = user.toObject();
  sendResponse(res, 201, { user: safeUser }, "user logged in successfully");
};

module.exports = {
  getAllUsers,
  register,
  login,
};
