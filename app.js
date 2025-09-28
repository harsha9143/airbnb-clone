const express = require("express");
const userRouter = require("./routes/userRouter");
const path = require("path");
const { hostRouter } = require("./routes/hostRouter");
const multer = require("multer");

const userController = require("./controllers/users");
const { default: mongoose } = require("mongoose");
const { authRouter } = require("./routes/authRouter");
const session = require("express-session");

const mongoDBStore = require("connect-mongodb-session")(session);

const app = express();

const DB_PATH =
  "mongodb+srv://harsha:harsha91437@practicemongodb.b6eh6ql.mongodb.net/airbnb?retryWrites=true&w=majority&appName=PracticeMongoDB";

const store = new mongoDBStore({
  uri: DB_PATH,
  collection: "sessions",
});

const randomString = (length) => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

app.set("view engine", "ejs");
app.set("views", "views");

app.use(express.urlencoded({ extended: true }));

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, randomString(7) + "-" + file.originalname);
  },
});

const fileFilter = (req, file, cb) => {
  if (
    file.mimetype === "image/jpeg" ||
    file.mimetype === "image/jpg" ||
    file.mimetype === "image/png"
  ) {
    cb(null, true);
  } else {
    cb(null, false);
  }
};

const multerOptions = {
  storage,
  fileFilter,
};

app.use(express.static(path.join(__dirname, "public")));
app.use("/uploads/", express.static(path.join(__dirname, "uploads")));

app.use(multer(multerOptions).single("image"));

app.use(
  session({
    secret: "Practing sessions for airbnb clone project",
    resave: false,
    saveUninitialized: true,
    store: store,
  })
);

app.use("/host", (req, res, next) => {
  if (req.session.isLoggedIn) {
    return next();
  }
  res.redirect("/login");
});
app.use(userRouter);
app.use("/auth", authRouter);

app.use("/host", hostRouter);

app.use(userController.error404);

const PORT = 3006;

mongoose.connect(DB_PATH).then(() => {
  app.listen(PORT, () => {
    console.log(
      `connection eshtablished successfully http://localhost:${PORT}`
    );
  });
});
