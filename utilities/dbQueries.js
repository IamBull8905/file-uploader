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

module.exports = { insertUserIntoDb, insertFolderIntoDb, getUserFoldersFromDb };
