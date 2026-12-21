const prisma = require("../utilities/prisma");

async function insertUserIntoDb(username, hashedPassword) {
  const user = await prisma.users.create({
    data: {
      username: username,
      password: hashedPassword,
    },
  });
  return user;
}

async function insertFolderIntoDb(folderName, userId) {
  const folder = await prisma.folders.create({
    data: {
      name: folderName,
      userId: userId,
    },
  });
  return folder;
}

async function getUserFoldersFromDb(userId) {
  const folders = await prisma.folders.findMany({
    where: { userId: userId },
  });
  return folders;
}

async function getSpecificFolderFromDb(folderId, folderName) {
  let folder = null;
  if (folderId) {
    folder = await prisma.folders.findUnique({
      where: { id: Number(folderId) },
    });
  } else {
    folder = await prisma.folders.findFirst({
      where: { name: folderName },
    });
  }
  return folder;
}

async function updateFolderInDb(newFolderName, folderId) {
  await prisma.folders.update({
    where: { id: folderId },
    data: { name: newFolderName },
  });
}

async function deleteFolderInDb(folderId) {
  await prisma.folders.delete({
    where: { id: folderId },
  });
}

async function insertFileInDb(
  originalName,
  filename,
  size,
  mimeType,
  encoding,
  path,
  folderId,
) {
  await prisma.files.create({
    data: {
      originalName: originalName,
      newName: filename,
      size: size,
      mimeType: mimeType,
      encoding: encoding,
      path: path,
      folderId: folderId,
    },
  });
}

async function getSpecificFileDetails(fileId) {
  const details = await prisma.files.findUnique({
    where: { id: Number(fileId) },
    select: {
      originalName: true,
      uploadedAt: true,
      size: true,
      mimeType: true,
      path: true,
    },
  });
  return details;
}

async function checkOwnership(fileId) {
  const file = await prisma.files.findUnique({
    where: { id: Number(fileId) },
    select: { folderId: true },
  });

  const user = await prisma.folders.findUnique({
    where: { id: file.folderId },
    select: { userId: true },
  });
  return user;
}

async function getSpecificFileFromDb(fileId) {
  const file = await prisma.files.findUnique({
    where: { id: Number(fileId) },
  });
  return file;
}

async function getAllFilesFromDb(folderId) {
  const files = await prisma.files.findMany({
    where: { folderId: Number(folderId) },
  });
  return files;
}

module.exports = {
  insertUserIntoDb,
  insertFolderIntoDb,
  getUserFoldersFromDb,
  getSpecificFolderFromDb,
  updateFolderInDb,
  deleteFolderInDb,
  insertFileInDb,
  getSpecificFileDetails,
  checkOwnership,
  getSpecificFileFromDb,
  getAllFilesFromDb,
};
