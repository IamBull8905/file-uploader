const { body, validationResult, matchedData } = require("express-validator");
const bcrypt = require("bcryptjs");
const passport = require("../utilities/passport");
const prisma = require("../utilities/prisma");

function isAuth(req, res, next) {
  if (req.isAuthenticated()) {
    next();
  } else {
    res.status(401).send("You are not authorised to view this content.");
  }
}

const userValidationChecks = [
  body("username")
    .trim()
    .notEmpty()
    .withMessage("Username cannot be left empty")
    .isLength({ min: 3, max: 25 })
    .withMessage("Usernames must be between 3 and 25 characters (inclusive)"),
  body("password")
    .notEmpty()
    .withMessage("Must set a password.")
    .isStrongPassword()
    .withMessage(
      "Passwords must have at least 8 characters, an uppercase character, a lowercase character, a number and a special character.",
    ),
  body("confirmPassword")
    .notEmpty()
    .withMessage("Must confirm password before proceeding.")
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error("Passwords do not match!");
      }
      return true;
    }),
];

const userLoginChecks = [
  body("username")
    .trim()
    .notEmpty()
    .withMessage("Username cannot be left empty.")
    .isLength({ min: 3, max: 25 })
    .withMessage("Usernames must be between 3 and 25 characters (inclusive)"),
  body("password").notEmpty().withMessage("Must enter a password."),
];

const insertCredentials = [
  ...userValidationChecks,
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("sign-up-form", {
        errors: errors.array(),
        username: req.body.username,
        password: req.body.password,
      });
    }
    const { username, password } = matchedData(req);
    try {
      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await prisma.users.create({
        data: {
          username: username,
          password: hashedPassword,
        },
      });
      req.login(user, (err) => {
        if (err) {
          console.error(err);
        } else {
          res.redirect("/protected/home");
        }
      });
    } catch (err) {
      if (err.code === "P2002") {
        return res.status(409).render("sign-up-form", {
          errors: [{ msg: "Username is already taken." }],
          username: req.body.username,
          password: req.body.password,
        });
      } else {
        return res.status(500).render("sign-up-form", {
          errors: [
            {
              msg: "An unknown error has occured. Please try again later.",
            },
          ],
          username: req.body.username,
          password: "",
        });
      }
    }
  },
];

const loginUser = [
  ...userLoginChecks,
  async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("login-form", {
        errors: errors.array(),
        username: req.body.username,
      });
    }
    passport.authenticate("local", {
      successRedirect: "/protected/home",
      failureRedirect: "/auth/login",
      failureMessage: true,
    })(req, res, next);
  },
];

module.exports = { insertCredentials, loginUser, isAuth };
