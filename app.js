const express = require("express");
const path = require("node:path");
const expressSession = require("express-session");
require("dotenv/config");
const passport = require("passport");
const { PrismaPg } = require("@prisma/adapter-pg");
const { PrismaClient } = require("./generated/prisma/client");
const { PrismaSessionStore } = require("@quixo3/prisma-session-store");
const { authRouter } = require("./routers/authRouter");
const { protectedRouter } = require("./routers/protectedRouter");

const connectionString = `${process.env.DATABASE_URL}`;
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

const app = express();
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(
  expressSession({
    cookie: {
      maxAge: 7 * 24 * 60 * 60 * 1000, // ms
    },
    secret: process.env.SESSION_SECRET,
    resave: true,
    saveUninitialized: true,
    store: new PrismaSessionStore(prisma, {
      checkPeriod: 2 * 60 * 1000, //ms
      dbRecordIdIsSessionId: true,
      dbRecordIdFunction: undefined,
    }),
  }),
);
app.use(passport.session());
app.use(express.urlencoded({ extended: false }));
app.use("/auth", authRouter);
app.use("/protected", protectedRouter);

app.get("/", (req, res) => {
  res.send("Renders homepage (unauthenticated) - wip");
});

app.listen(3000, (err) => {
  if (err) {
    throw err;
  }
  console.log("File uploader listening on port 3000!");
});
