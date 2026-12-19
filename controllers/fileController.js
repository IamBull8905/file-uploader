const multer = require("multer");
const path = require("path");
const { getSpecificFolderFromDb, insertFileInDb } = require("../utilities/dbQueries");
const upload = multer({ dest: path.join(__dirname, "../public/uploads") });

function uploadFile(req, res, next) {
  upload.single("fileInput")(req, res, (err) => {
    if (err) {
      return next(err);
    }
    next();
  });
}

async function linkFileToFolder(req, res, next) {
  const folderToLink = await getSpecificFolderFromDb(null, req.body.Folder);
  console.log(folderToLink);
  await insertFileInDb(req.file.fieldname, req.file.size, req.file.mimetype, req.file.encoding, folderToLink.id)
  res.send("file uploaded & linked successfully");
}

module.exports = { uploadFile, linkFileToFolder };
