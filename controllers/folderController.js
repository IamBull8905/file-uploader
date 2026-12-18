const { body, validationResult, matchedData } = require("express-validator");
const {
  insertFolderIntoDb,
  getUserFoldersFromDb,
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

module.exports = { createFolder, showUserFolders };
