const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = Schema({
    title: {
        type: String,
        required: false,
    },
    description: {
        type: String,
        required: false,
    },
    image: {
        url: {
            type: String,
            default: "https://media.istockphoto.com/id/185275043/photo/old-stone-house.jpg?s=612x612&w=is&k=20&c=__kTnUsTJygP7EZLb3IHhcJCvULPg2eqF31M4w3NH0o=",
        },
        filename: {
            type: String,
            default: "default",
        },
    },
    price: {
        type: Number,
        required: false,
    },
    location: {
        type: String,
        required: false,
    },
    country: {
        type: String,
        required: false,
    },
    reviews:[
        {
            type:Schema.Types.ObjectId,
            ref: "Review",
        },
    ]
});

listingSchema.post("findOneAndDelete", async function (doc) {
    if (doc) {
        await Review.deleteMany({ _id: { $in: doc.reviews } });
    }
});

const Listing = mongoose.model("Listing",listingSchema);
module.exports = Listing;