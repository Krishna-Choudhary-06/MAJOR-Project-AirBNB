const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const listingsRouter = require("./routes/listings.js");
const reviewsRouter = require("./routes/reviews.js");
const userRouter = require("./routes/user.js");

const sessions = require("express-session");
const flash= require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");
app.engine("ejs", ejsMate);


main()
.then(()=>{
    console.log("Connected to DB");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

const sessionOptions = {
    secret:"mysupersecretcode",
    resave: false,
    saveUninitialized: true,
    cookie:{
        expires: Date.now() + 1000*60*60*24*3,
        maxAge:1000*60*60*24*3,
        httpOnly:true
    },
};

app.use(sessions(sessionOptions)); //must be before password so to remember in further pages
app.use(flash());

//autentication and authorisation
app.use(passport.initialize()); //initialises the system
app.use(passport.session()); //sends info from one page to another after login
passport.use(new LocalStrategy(User.authenticate())); //provides stragtegy to authenticate //static method to authenticate user
passport.serializeUser(User.serializeUser()); //user object saved to session //static method to save user object to session
passport.deserializeUser(User.deserializeUser()); //user object from session //static method to retrieve user object from session


app.use((req, res, next)=>{
    res.locals.success= req.flash("success"); //this makes the success and error variables available in all ejs files
    res.locals.error= req.flash("error");
    next();
});
app.set("view engine","ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

app.use("/listings", listingsRouter);
app.use("/listings/:id/reviews", reviewsRouter);
app.use("/", userRouter);

app.get("/", (req, res) => {
    res.redirect("/listings");
});


//page not found
app.use((req, res, next) => {
    next(new ExpressError(404, "Page Not Found."));
});

//error handling middleware
app.use((err, req, res, next) => {
    if (err.name === "CastError") {
        err.statusCode = 404;
        err.message = "Invalid listing ID.";
    }
    const { statusCode = 500, message = "Something went wrong!!" } = err;
    res.status(statusCode).render("error.ejs", { err: { statusCode, message } });
});

app.listen(8080, ()=>{
    console.log("Server is working at port 8080");
});
