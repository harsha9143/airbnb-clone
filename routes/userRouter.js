const express = require("express");
const homeController = require("../controllers/homes");
const favouritesController = require("../controllers/favourites");
const userController = require("../controllers/users");

const userRouter = express.Router();

userRouter.get("/", homeController.getHomes);

userRouter.get("/bookings", homeController.getBookings);

userRouter.get("/reserve", homeController.getReserves);

userRouter.get("/homes/:homeId", homeController.getHomeDetails);

userRouter.post("/favourites", favouritesController.addFavourites);

userRouter.get("/favourites", favouritesController.getFavourites);

userRouter.get("/rules/:homeId", homeController.getHomeRules);

userRouter.post("/delete/:homeId", favouritesController.deleteFavHome);

module.exports = userRouter;
