const multer = require("multer");
const path = require("path");
const upload = multer({ dest: path.join(__dirname, "../public/uploads") });

function uploadFile(req, res, next) {
  upload.single("fileInput")(req, res, (err) => {
    if (err) {
      return next(err);
    }
  });
  res.send("file uploaded successfully");
}

module.exports = { uploadFile };
