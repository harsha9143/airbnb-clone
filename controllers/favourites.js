const User = require("../models/user");

exports.getFavourites = async (req, res, next) => {
  const userId = req.session.user._id;
  const user = await User.findById(userId).populate("favourites");
  const favHomes = user.favourites;

  res.render("store/favouritelist", {
    pageTitle: "Favourites",
    currentPage: "favourites",
    favHomes: favHomes,
    isLoggedIn: req.session.isLoggedIn,
    user: req.session.user,
  });
};

exports.addFavourites = async (req, res, next) => {
  const userId = req.session.user._id;
  const user = await User.findById(userId);
  const homeId = req.body.homeId;

  if (!user.favourites.includes(homeId)) {
    user.favourites.push(homeId);
    await user.save();
  }
  res.redirect("/favourites");
  //     res.redirect("/favourites");
  //   })
  //   .catch((err) => {
  //     console.log("error occured", err);
  //   });
  // (async () => {
  //   await fav.save();
  //   //await res.redirect("/favourites");
  //   await console.log("House moved to favourites");
  // })();
};

exports.deleteFavHome = async (req, res, next) => {
  const homeId = req.body.homeId;
  const userId = req.session.user._id;

  const user = await User.findById(userId);

  if (user.favourites.includes(homeId)) {
    user.favourites = user.favourites.filter(
      (home) => home.toString() !== homeId.toString()
    );
  }
  await user.save();

  res.redirect("/favourites");
  // Favourites.deleteFavById(req.params.homeId)
  //   .then(() => {
  //     res.redirect("/favourites");
  //   })
  //   .catch((err) => {
  //     console.log("error Occured");
  //   });
};
