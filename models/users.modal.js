const mongoose = require("mongoose");
const validator = require("validator");
const bcrypt = require("bcryptjs");
const USER_ROLES = require("../utils/userRoles");

const nameValidators = (field) => [
  {
    validator: (value) => validator.isLength(value, { min: 2, max: 50 }),
    message: `${field} must be between 2 and 50 characters`,
  },
  {
    validator: (value) =>
      validator.isAlpha(value, "en-US", { ignore: " -'" }) ||
      validator.isAlpha(value, "ar", { ignore: " -'" }),
    message: `${field} must contain only letters`,
  },
];

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: [true, "first name is required"],
      trim: true,
      validate: nameValidators("first name"),
    },
    lastName: {
      type: String,
      required: [true, "last name is required"],
      trim: true,
      validate: nameValidators("last name"),
    },
    email: {
      type: String,
      required: [true, "email is required"],
      unique: true,
      trim: true,
      lowercase: true,
      validate: [validator.isEmail, "please enter a valid email"],
    },
    password: {
      type: String,
      required: [true, "password is required"],
      validate: [
        validator.isStrongPassword,
        "password must be at least 8 characters and include uppercase, lowercase, number, and symbol",
      ],
    },
    token: {
      type: String,
    },
    role: {
      type: String,
      enum: [USER_ROLES.ADMIN, USER_ROLES.USER],
      default: USER_ROLES.USER,
    },
    avatar: {
      type: String,
      default: "uploads/profile.jpg",
    },
  },

  { strict: "throw" },
);

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model("User", userSchema);
