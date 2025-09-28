// exports.getUser = (req, res, next) => {
//   res.render("home", { houseNames: houseNames, pageTitle: "airbnb" });
// };

exports.error404 = (req, res, next) => {
  res.status(404).render("error404", {
    pageTitle: "Page Not Found",
    currentPage: "error",
    isLoggedIn: req.session.isLoggedIn,
  });
};
