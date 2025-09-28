const { check, validationResult } = require("express-validator");
const User = require("../models/user");
const bcrypt = require("bcryptjs");
const user = require("../models/user");

exports.loginPage = (req, res, next) => {
  res.render("auth/login-page", {
    pageTitle: "Login",
    isLoggedIn: req.isLoggedIn,
    user: {},
  });
};

exports.accountPage = (req, res, next) => {
  const { email, password } = req.body;

  User.findOne({ email: email })
    .then((user) => {
      const errors = [];
      if (!user) {
        errors.push("Account with this email id does not exist");
        return res.status(422).render("auth/login-page", {
          pageTitle: "Login",
          isLoggedIn: false,
          errorMessage: errors,
          user: {},
        });
      }
      bcrypt.compare(password, user.password).then((doMatch) => {
        if (!doMatch) {
          errors.push("Invalid password");
          return res.status(422).render("auth/login-page", {
            pageTitle: "Login",
            isLoggedIn: false,
            errorMessage: errors,
            user: {},
          });
        }
        req.session.isLoggedIn = true;
        req.session.user = user;
        return req.session.save(() => {
          res.redirect("/");
        });
      });
    })
    .catch((err) => {
      console.log("user not found");
    });
};

exports.logoutUser = (req, res, next) => {
  req.session.destroy(() => {
    res.redirect("/auth/login");
  });
};

exports.signUpUser = (req, res, next) => {
  res.render("auth/sign-up", {
    pageTitle: "sign up",
    isLoggedIn: req.session.isLoggedIn,
    user: {},
  });
};

exports.signUpDone = [
  check("firstname")
    .trim()
    .isLength({ min: 2 })
    .withMessage("First name must be at least 2 characters long.")
    .matches(/^[a-zA-Z]+$/)
    .withMessage("First name must contain only letters."),
  check("lastname")
    .trim()
    .matches(/^[a-zA-Z]+$/)
    .withMessage("First name must contain only letters."),
  check("email")
    .isEmail()
    .withMessage("Please enter a valid email address.")
    .normalizeEmail(),
  check("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long.")
    .matches(/[A-Z]/)
    .withMessage("Password must contain at least one uppercase letter.")
    .matches(/[a-z]/)
    .withMessage("Password must contain at least one lowercase letter.")
    .matches(/[0-9]/)
    .withMessage("Password must contain at least one number.")
    .matches(/[!@#$%^&*()_\-+={}[\]:";'<>,.?]/)
    .withMessage("Password must contain at least one special character."),
  check("confirmpassword").custom((value, { req }) => {
    if (value !== req.body.password) {
      throw new Error("Passwords do not match.");
    }
    return true;
  }),
  check("usertype")
    .notEmpty()
    .isIn(["guest", "host"])
    .withMessage("User type must be either 'guest' or 'host'."),
  check("terms")
    .equals("on")
    .withMessage("You must accept the terms and conditions."),
  (req, res, next) => {
    const { firstname, lastname, email, password, usertype } = req.body;

    const termsAccepted = req.body.terms === "on";

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).render("auth/sign-up", {
        pageTitle: "Sign up",
        isLoggedIn: false,
        errorMessage: errors.array().map((err) => err.msg),
        oldInput: {
          firstname,
          lastname,
          email,
          password,
          usertype,
          terms: termsAccepted,
        },
        user: {},
      });
    }

    bcrypt
      .hash(password, 12)
      .then((hashedPassword) => {
        const user = new User({
          firstname,
          lastname,
          email,
          password: hashedPassword,
          usertype,
          //terms: termsAccepted,
        });
        user.save().then(() => {
          res.redirect("/");
        });
      })
      .catch((err) => {
        let errors = [];

        // Handle duplicate email error
        if (err.code === 11000 && err.keyPattern && err.keyPattern.email) {
          errors.push("Email already exists. Please use another email.");
        } else if (err.name === "ValidationError") {
          for (let field in err.errors) {
            errors.push(err.errors[field].message);
          }
        } else {
          errors.push(err.message);
        }

        return res.status(422).render("auth/sign-up", {
          pageTitle: "Sign up",
          isLoggedIn: false,
          errorMessage: errors,
          oldInput: {
            firstname,
            lastname,
            email,
            password,
            usertype,
            terms: req.body.terms === "on",
          },
        });
      });
  },
];
