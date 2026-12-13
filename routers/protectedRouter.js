const { Router } = require("express");
const { isAuth } = require("../controllers/authController");

const protectedRouter = Router();

protectedRouter.get("/home", isAuth, (req, res) => {
  res.send("Renders authenticated users' homepage - wip.");
});

module.exports = { protectedRouter };