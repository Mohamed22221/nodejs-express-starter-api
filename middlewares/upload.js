const crypto = require("crypto");
const path = require("path");
const fs = require("fs");
const multer = require("multer");

const uploadsDir = path.join(__dirname, "..", "uploads");
fs.mkdirSync(uploadsDir, { recursive: true });

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    crypto.randomBytes(3, function (err, raw) {
      if (err) return cb(err);
      const ext = path.extname(file.originalname).toLowerCase();
      cb(null, `${file.fieldname}-${raw.toString("hex")}${ext}`);
    });
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB
  },
});

module.exports = upload;
