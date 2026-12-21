const { Router } = require("express");
const { isAuth } = require("../controllers/authController");
const {
  createFolder,
  showUserFolders,
  getSpecificFolder,
  updateFolder,
  deleteSpecificFolder,
  showSpecificFolderContents,
} = require("../controllers/folderController");

const folderRouter = Router();

folderRouter.get("/new", isAuth, (req, res) => {
  res.render("create-folder-form");
});

folderRouter.post("/new", isAuth, createFolder);

folderRouter.get("/", isAuth, showUserFolders);

folderRouter.get("/update/:id", isAuth, getSpecificFolder, (req, res) => {
  res.render("update-folder-form", { folder: req.folderToModify });
});

folderRouter.post("/update/:id", isAuth, getSpecificFolder, updateFolder);

folderRouter.post(
  "/delete/:id",
  isAuth,
  getSpecificFolder,
  deleteSpecificFolder,
);

folderRouter.get(
  "/contents/:id",
  isAuth,
  getSpecificFolder,
  showSpecificFolderContents,
);

module.exports = { folderRouter };
