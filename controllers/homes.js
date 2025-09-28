//const Favourite = require("../models/favourite");
const Home = require("../models/home");
const path = require("path");
const rootDir = require("../utils/pathutil");
const fs = require("fs");

exports.getAddHome = (req, res, next) => {
  res.render("host/addHome", {
    pageTitle: "add your home",
    currentPage: "addHome",
    isLoggedIn: req.session.isLoggedIn,
    user: req.session.user,
  });
};

exports.addHomePage = (req, res, next) => {
  const { name, cost, location, rating, description } = req.body;
  if (!req.file) {
    return res.status(400).send("No image uploaded");
  }

  const home = new Home({
    name,
    cost,
    location,
    rating,
    image: req.file.path,
    description,
  });
  console.log(req.file);

  home.save().then(() => {
    res.redirect("/");
  });
};

exports.getHomes = (req, res, next) => {
  Home.find().then((registeredHomes) => {
    res.render("store/homelist", {
      registeredHomes: registeredHomes,
      pageTitle: "airbnb",
      currentPage: "homes",
      isLoggedIn: req.session.isLoggedIn,
      user: req.session.user,
    });
  });
};

exports.getBookings = (req, res, next) => {
  res.render("store/bookings", {
    pageTitle: "bookings",
    currentPage: "bookings",
    isLoggedIn: req.session.isLoggedIn,
    user: req.session.user,
  });
};

exports.getReserves = (req, res, next) => {
  res.render("store/reserve", {
    pageTitle: "reserves",
    currentPage: "reserves",
    isLoggedIn: req.session.isLoggedIn,
    user: req.session.user,
  });
};

exports.getHomeDetails = (req, res, next) => {
  Home.findById(req.params.homeId)
    .then((houseDetails) => {
      console.log(houseDetails.image);
      res.render("store/home-detail", {
        houseDetails: houseDetails,
        pageTitle: "Home",
        currentPage: "homeDetail",
        isLoggedIn: req.session.isLoggedIn,
        user: req.session.user,
      });
    })
    .catch((err) => {
      console.log(err);
    });
};

exports.editDetails = (req, res, next) => {
  // Home.findById(req.body._id).then((homeDetails) => {
  //   res.render("host/edit-home", {
  //     house: homeDetails,
  //     pageTitle: "edit your details",
  //   });
  // });
  (async () => {
    const homeDetails = await Home.findById(req.body._id);
    await res.render("host/edit-home", {
      house: homeDetails,
      pageTitle: "edit your details",
      currentPage: "edit",
      isLoggedIn: req.session.isLoggedIn,
      user: req.session.user,
    });
  })();
};

exports.saveDetails = (req, res, next) => {
  const { _id, name, cost, location, rating, description } = req.body;

  Home.findById(_id)
    .then((home) => {
      home.name = name;
      home.cost = cost;
      home.location = location;
      home.rating = rating;
      home.description = description;

      if (req.file) {
        fs.unlink(home.image, (err) => {
          if (err) {
            console.log("Error deleting old image:", err);
          }
        });
        home.image = req.file.path;
      }

      home
        .save()
        .then((result) => {
          console.log("successful", result);
        })
        .catch((err) => {
          console.log("error occured");
        })
        .finally(() => {
          res.redirect("/");
        });
    })
    .catch(() => {
      console.log("error occured");
    });
  //   (
  //   // home
  //   //   .save()
  //   //   .then((result) => {
  //   //     console.log("Home updated", result);
  //   //     res.redirect("/");
  //   //   })
  //   //   .catch((err) => {
  //   //     console.log("Error occured", err);
  //   //   });
  //   async () => {
  //     await home.save();
  //     await res.redirect("/");
  //   }
  // )();
};

exports.deleteHome = (req, res, next) => {
  // Home.deleteHomeById(req.params.homeId)
  //   .then(() => {
  //     res.redirect("/");
  //   })
  //   .catch((err) => console.log(err));
  (async () => {
    await Home.findByIdAndDelete(req.params.homeId);
    //await Favourite.deleteMany({ homeId: req.params.homeId });
    await res.redirect("/");
  })();
};

exports.getHomeRules = (req, res, next) => {
  if (!req.session.isLoggedIn) {
    return res.redirect("/auth/login");
  }

  const homeId = req.params.homeId;

  const rulesFileName = "House Rules.pdf";

  const filePath = path.join(rootDir, "data", rulesFileName);

  res.download(filePath, "sample-test.pdf", (err) => {
    if (err) {
      console.log(err);
      res.status(500).send("Error downloading file");
    }
  });
};
