const { Router } = require("express");
const { isAuth } = require("../controllers/authController");
const { uploadFile } = require("../controllers/fileController");

const fileRouter = Router();

fileRouter.get("/new", isAuth, (req, res) => {
  res.render("file-upload-form");
});

fileRouter.post("/new", isAuth, uploadFile);

module.exports = { fileRouter };
