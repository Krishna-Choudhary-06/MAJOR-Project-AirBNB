const Joi = require("joi");

const listingSchema = Joi.object({
    title: Joi.string()
        .trim()
        .min(1)
        .required()
        .messages({
            "any.required": "Title is required.",
            "string.empty": "Title cannot be empty.",
            "string.min": "Title must be at least 1 character."
        }),
    description: Joi.string()
        .trim()
        .min(1)
        .required()
        .messages({
            "any.required": "Description is required.",
            "string.empty": "Description cannot be empty.",
            "string.min": "Description must be at least 1 character."
        }),
    price: Joi.number()
        .required()
        .min(0)
        .messages({
            "any.required": "Price is required.",
            "number.base": "Price must be a number.",
            "number.min": "Price must be a positive number."
        }),
    location: Joi.string()
        .trim()
        .min(1)
        .required()
        .messages({
            "any.required": "Location is required.",
            "string.empty": "Location cannot be empty.",
            "string.min": "Location must be at least 1 character."
        }),
    country: Joi.string()
        .trim()
        .min(1)
        .required()
        .messages({
            "any.required": "Country is required.",
            "string.empty": "Country cannot be empty.",
            "string.min": "Country must be at least 1 character."
        }),
    image: Joi.object({
        url: Joi.string()
            .uri()
            .allow(null)
            .allow("")
            .messages({
                "string.uri": "Image URL must be a valid URL."
            }),
        filename: Joi.string()
            .allow(null)
            .allow("")
    }).allow(null)
});

const reviewSchema = Joi.object({
    review: Joi.object({
        rating: Joi.number()
            .required()
            .min(1)
            .max(5)
            .messages({
                "number.base": "Rating must be a number.",
                "any.required": "Rating is required.",
                "number.min": "Rating must be at least 1.",
                "number.max": "Rating cannot exceed 5."
            }),
        comment: Joi.string()
            .trim()
            .min(1)
            .required()
            .max(500)
            .messages({
                "any.required": "Comment is required.",
                "string.empty": "Comment cannot be empty.",
                "string.min": "Comment cannot be empty.",
                "string.max": "Comment cannot exceed 500 characters."
            })
    }).required()
});

module.exports = { listingSchema, reviewSchema };