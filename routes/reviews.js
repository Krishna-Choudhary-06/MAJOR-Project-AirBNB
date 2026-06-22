const express = require("express");
const router = express.Router({ mergeParams: true });
const Listing = require("../models/listing.js");
const Review = require("../models/review.js");
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const validateReview = require("../utils/validateReview.js");

router.post("/", validateReview, wrapAsync(async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
        throw new ExpressError(404, "Listing not found.");
    }

    const { rating, comment } = req.body.review || {};
    const review = new Review({
        rating: Number(rating),
        comment: comment ? comment.trim() : undefined
    });
    await review.save();

    listing.reviews.push(review);
    await listing.save();

    req.flash("success", "New Review Added!");
    res.redirect(`/listings/${id}`);
}));

router.delete("/:reviewId", wrapAsync(async (req, res) => {
    const { id, reviewId } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
        throw new ExpressError(404, "Listing not found.");
    }

    await Review.findByIdAndDelete(reviewId);
    listing.reviews = listing.reviews.filter(review => review.toString() !== reviewId);
    await listing.save();

    req.flash("success", "Review Deleted!");
    res.redirect(`/listings/${id}`);
}));

module.exports = router;
