const { body, validationResult, matchedData } = require("express-validator");
const {
  insertFolderIntoDb,
  getUserFoldersFromDb,
  getSpecificFolderFromDb,
  updateFolderInDb,
  deleteFolderInDb,
  getAllFilesFromDb,
} = require("../utilities/dbQueries");

const folderNameChecks = [
  body("folderName")
    .trim()
    .notEmpty()
    .withMessage("Folder name can't be left empty!")
    .isLength({ max: 255 })
    .withMessage("Folder names must be below 255 characters."),
];

const createFolder = [
  ...folderNameChecks,
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("create-folder-form", {
        errors: errors.array(),
        folderName: req.body.folderName,
      });
    }
    const { folderName } = matchedData(req);
    const userId = req.user.id;
    await insertFolderIntoDb(folderName, userId);
    res.redirect("/folders/");
  },
];

async function showUserFolders(req, res) {
  let folders = await getUserFoldersFromDb(req.user.id);
  res.render("protected-dashboard", { folders: folders });
}

async function getSpecificFolder(req, res, next) {
  let requestedFolder = await getSpecificFolderFromDb(req.params.id, null);
  req.folderToModify = requestedFolder;
  next();
}

const updateFolder = [
  ...folderNameChecks,
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("update-folder-form", {
        errors: errors.array(),
        folder: req.folderToModify,
      });
    }
    const { folderName } = matchedData(req);
    const folderId = req.folderToModify.id;
    await updateFolderInDb(folderName, folderId);
    res.redirect("/folders/");
  },
];

async function deleteSpecificFolder(req, res) {
  await deleteFolderInDb(req.folderToModify.id);
  res.redirect("/folders/");
}

async function showSpecificFolderContents(req, res) {
  const files = await getAllFilesFromDb(req.folderToModify.id);
  res.render("folder-contents", { files: files });
}

module.exports = {
  createFolder,
  showUserFolders,
  getSpecificFolder,
  updateFolder,
  deleteSpecificFolder,
  showSpecificFolderContents,
};
