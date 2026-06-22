const express = require("express");
const router = express.Router();
const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const validateListing = require("../utils/validateListing.js");

const findListing = async (id) => {
    const listing = await Listing.findById(id).populate("reviews");
    if (!listing) {
        throw new ExpressError(404, "Listing not found.");
    }
    return listing;
};

router.get("/", wrapAsync(async (req, res) => {
    const allList = await Listing.find({});
    res.render("listings/index.ejs", { allList });
}));

router.get("/new", (req, res) => {
    res.render("listings/new.ejs");
});

router.post("/", validateListing, wrapAsync(async (req, res) => {
    const newListing = new Listing(req.body);
    await newListing.save();
    req.flash("success", "New Listing Added");
    res.redirect("/listings");
}));

router.get("/:id", wrapAsync(async (req, res) => {
    const listing = await findListing(req.params.id);
    res.render("listings/show.ejs", { listing });
}));

router.get("/:id/edit", wrapAsync(async (req, res) => {
    const listing = await Listing.findById(req.params.id);
    if (!listing) {
        throw new ExpressError(404, "Listing not found.");
    }
    res.render("listings/edit.ejs", { listing });
}));

router.put("/:id", validateListing, wrapAsync(async (req, res) => {
    const listing = await Listing.findByIdAndUpdate(req.params.id, { ...req.body }, { new: true, runValidators: true });
    if (!listing) {
        throw new ExpressError(404, "Listing not found.");
    }
    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${listing._id}`);
}));

router.delete("/:id", wrapAsync(async (req, res) => {
    const listing = await Listing.findByIdAndDelete(req.params.id);
    if (!listing) {
        throw new ExpressError(404, "Listing not found.");
    }
    req.flash("success", "Listing Deleted!");
    res.redirect("/listings");
}));

module.exports = router;
