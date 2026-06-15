const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const listingsRouter = require("./routes/listings.js");
const reviewsRouter = require("./routes/reviews.js");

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

app.set("view engine","ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

app.use("/listings", listingsRouter);
app.use("/listings/:id/reviews", reviewsRouter);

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
