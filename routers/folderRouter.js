const { Router } = require("express");
const { isAuth } = require("../controllers/authController");
const { createFolder, showUserFolders } = require("../controllers/folderController");

const folderRouter = Router();

folderRouter.get("/new", isAuth, (req, res) => {
  res.render("create-folder-form");
});

folderRouter.post("/new", isAuth, createFolder);

folderRouter.get("/", isAuth, showUserFolders);

module.exports = { folderRouter };
