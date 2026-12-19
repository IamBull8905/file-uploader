const { Router } = require("express");
const { isAuth } = require("../controllers/authController");
const { uploadFile, linkFileToFolder } = require("../controllers/fileController");
const { getUserFoldersFromDb } = require("../utilities/dbQueries");

const fileRouter = Router();

fileRouter.get("/new", isAuth, async (req, res) => {
  const allFolders = await getUserFoldersFromDb(req.user.id);
  res.render("file-upload-form", { folders: allFolders });
});

fileRouter.post("/new", isAuth, uploadFile, linkFileToFolder);

module.exports = { fileRouter };
