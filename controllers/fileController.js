const multer = require("multer");
const supabase = require("../utilities/supabase");
const path = require("path");
const { getSpecificFolderFromDb, insertFileInDb, getSpecificFileDetails, getSpecificFileFromDb } = require("../utilities/dbQueries");
const upload = multer({ dest: path.join(__dirname, "../public/uploads") });

function uploadFile(req, res, next) {
  upload.single("fileInput")(req, res, (err) => {
    if (err) {
      return next(err);
    }
    next();
  });
}

async function linkFileToFolder(req, res) {
  const folderToLink = await getSpecificFolderFromDb(null, req.body.Folder);
  const { data, error } = await supabase.storage.from('user-files').upload(`${req.user.id}/${req.body.Folder}/${req.file.filename}`, req.file, {
  contentType: req.file.mimetype})
  if (error) {
    throw error;
  }
  console.log(data);

  await insertFileInDb(req.file.originalname, req.file.filename, req.file.size, req.file.mimetype, req.file.encoding, folderToLink.id)
  res.send("file uploaded & linked successfully");
}

async function showFileDetails(req, res) {
  const fileDetails = await getSpecificFileDetails(req.params.id);
  res.render("file-details", {details: fileDetails})
}

async function downloadFile(req, res) {
  const fileId = req.params.id;
  const fileToDownload = await getSpecificFileFromDb(fileId);
  res.type(fileToDownload.newName);
  res.download(path.join(__dirname, "../public/uploads", fileToDownload.newName));
}

module.exports = { uploadFile, linkFileToFolder, showFileDetails, downloadFile };
