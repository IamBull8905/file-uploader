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

async function getSpecificFolderFromDb(folderId) {
  const folder = await prisma.folders.findUnique({
    where: { id: Number(folderId) },
  });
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

module.exports = {
  insertUserIntoDb,
  insertFolderIntoDb,
  getUserFoldersFromDb,
  getSpecificFolderFromDb,
  updateFolderInDb,
  deleteFolderInDb,
};
