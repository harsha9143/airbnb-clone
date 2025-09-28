const express = require("express");

const authRouter = express.Router();

const authController = require("../controllers/authController");

authRouter.get("/login", authController.loginPage);

authRouter.post("/account", authController.accountPage);

authRouter.post("/logout", authController.logoutUser);

authRouter.get("/signup", authController.signUpUser);

authRouter.post("/signup", authController.signUpDone);

exports.authRouter = authRouter;
