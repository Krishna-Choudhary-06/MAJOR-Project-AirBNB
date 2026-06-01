const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = Schema({
    title: {
        type:String,
        required:true,
    },
    description: String,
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
    price:Number,
    location:String,
    country:String,
})

const Listing = mongoose.model("Listing",listingSchema);
module.exports = Listing;