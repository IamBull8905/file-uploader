const { Router } = require("express");
const { isAuth } = require("../controllers/authController");
const {
  uploadFile,
  linkFileToFolder,
  showFileDetails,
  downloadFile,
} = require("../controllers/fileController");
const { getUserFoldersFromDb } = require("../utilities/dbQueries");

const fileRouter = Router();

fileRouter.get("/new", isAuth, async (req, res) => {
  const allFolders = await getUserFoldersFromDb(req.user.id);
  res.render("file-upload-form", { folders: allFolders });
});

fileRouter.post("/new", isAuth, uploadFile, linkFileToFolder);

fileRouter.get("/:id/details", isAuth, showFileDetails);

fileRouter.get("/:id/download", isAuth, downloadFile);

// fileRouter.post("/:id/delete", isAuth, );

module.exports = { fileRouter };
