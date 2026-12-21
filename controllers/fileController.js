const multer = require("multer");
const supabase = require("../utilities/supabase");
const path = require("path");
const fs = require("fs");
const {
  getSpecificFolderFromDb,
  insertFileInDb,
  getSpecificFileDetails,
  getSpecificFileFromDb,
  checkOwnership,
} = require("../utilities/dbQueries");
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
  if (
    !req.file.mimetype.startsWith("image/") &&
    !req.file.mimetype.startsWith("video/") &&
    !req.file.mimetype.startsWith("audio/")
  ) {
    throw new Error(
      "Your file type is not supported in this app (must be /image, /video, /audio!",
    );
  }

  if (req.file.size > 10000000) {
    throw new Error("Your file is too large!");
  }

  const folderToLink = await getSpecificFolderFromDb(null, req.body.Folder);
  const filePath = `${req.user.id}/${req.body.Folder}/${req.file.filename}`;
  const fileBuffer = fs.readFileSync(req.file.path);

  const { data, error } = await supabase.storage
    .from("store-user-files")
    .upload(filePath, fileBuffer, {
      contentType: req.file.mimetype,
    });
  if (error) {
    throw error;
  }
  await insertFileInDb(
    req.file.originalname,
    req.file.filename,
    req.file.size,
    req.file.mimetype,
    req.file.encoding,
    filePath,
    folderToLink.id,
  );
  res.send("file uploaded & linked successfully");
}

async function showFileDetails(req, res) {
  const actualUser = await checkOwnership(req.params.id);
  if (Number(actualUser.userId) !== req.user.id) {
    return res.status(403).send("You do not have access to look at this file!");
  }
  const fileDetails = await getSpecificFileDetails(req.params.id);
  const { data, error } = await supabase.storage
    .from("store-user-files")
    .createSignedUrl(fileDetails.path, 60);
  if (error) {
    throw error;
  }
  delete fileDetails.path;
  fileDetails.url = data.signedUrl;
  res.render("file-details", { details: fileDetails });
}

async function downloadFile(req, res) {
  const actualUser = await checkOwnership(req.params.id);
  if (Number(actualUser.userId) !== req.user.id) {
    return res.status(403).send("You do not have access to look at this file!");
  }
  const fileToDownload = await getSpecificFileFromDb(req.params.id);
  const { data, error } = await supabase.storage
    .from("store-user-files")
    .createSignedUrl(fileToDownload.path, 60, { download: true });
  res.redirect(data.signedUrl);
  if (error) {
    throw error;
  }
}

module.exports = {
  uploadFile,
  linkFileToFolder,
  showFileDetails,
  downloadFile,
};
