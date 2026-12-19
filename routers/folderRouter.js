const { Router } = require("express");
const { isAuth } = require("../controllers/authController");
const { createFolder, showUserFolders, getSpecificFolder, updateFolder } = require("../controllers/folderController");

const folderRouter = Router();

folderRouter.get("/new", isAuth, (req, res) => {
  res.render("create-folder-form");
});

folderRouter.post("/new", isAuth, createFolder);

folderRouter.get("/", isAuth, showUserFolders);

folderRouter.get("/update/:id", isAuth, getSpecificFolder, (req, res) => {
  res.render("update-folder-form", {folder: req.folderToModify});
});

folderRouter.post("/update/:id", isAuth, getSpecificFolder, updateFolder);

module.exports = { folderRouter };
