const express = require("express");
const homesController = require("../controllers/homes");

const hostRouter = express.Router();

hostRouter.get("/add-home", homesController.getAddHome);

hostRouter.post("/add-home", homesController.addHomePage);

hostRouter.post("/editPage", homesController.editDetails);

hostRouter.post("/details-saved", homesController.saveDetails);

hostRouter.post("/delete-home/:homeId", homesController.deleteHome);

exports.hostRouter = hostRouter;
